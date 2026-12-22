import fs from "fs/promises";
import path from "path";

const DEFAULT_REPO = "elomrancompany/Portfolio";

export function getGitHubConfig() {
  const token = process.env.GITHUB_TOKEN || "";
  const repo = process.env.GITHUB_REPO || DEFAULT_REPO;
  const branch = process.env.GITHUB_BRANCH || "main";
  return {
    configured: Boolean(token && repo.includes("/")),
    token,
    repo,
    branch,
  };
}

interface GitHubFileResult {
  content: Buffer;
  sha?: string;
}

async function githubGetFile(filePath: string): Promise<GitHubFileResult | null> {
  const { configured, token, repo, branch } = getGitHubConfig();
  if (!configured) return null;

  const url = `https://api.github.com/repos/${repo}/contents/${encodeURI(
    filePath
  )}?ref=${encodeURIComponent(branch)}`;

  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
    },
    cache: "no-store",
  });

  if (res.status === 404) return null;
  if (!res.ok) {
    throw new Error(`GitHub GET ${filePath} failed (${res.status})`);
  }

  const json = (await res.json()) as {
    content?: string;
    sha?: string;
    download_url?: string;
  };

  if (json.content) {
    const clean = json.content.replace(/\n/g, "");
    return { content: Buffer.from(clean, "base64"), sha: json.sha };
  }

  // Fallback for files >1MB where GitHub omits inline content
  if (json.download_url) {
    const rawRes = await fetch(json.download_url, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    if (rawRes.ok) {
      const ab = await rawRes.arrayBuffer();
      return { content: Buffer.from(ab), sha: json.sha };
    }
  }

  return null;
}

async function githubPutFile(
  filePath: string,
  buffer: Buffer,
  message: string
): Promise<void> {
  const { configured, token, repo, branch } = getGitHubConfig();
  if (!configured) {
    throw new Error("GITHUB_TOKEN is not configured.");
  }

  const url = `https://api.github.com/repos/${repo}/contents/${encodeURI(
    filePath
  )}`;

  // Fetch existing SHA (retry once on 409 conflict)
  for (let attempt = 0; attempt < 2; attempt++) {
    const existing = await githubGetFile(filePath).catch(() => null);
    const body: Record<string, string> = {
      message,
      content: buffer.toString("base64"),
      branch,
    };
    if (existing?.sha) {
      body.sha = existing.sha;
    }

    const res = await fetch(url, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
        "Content-Type": "application/json",
        "X-GitHub-Api-Version": "2022-11-28",
      },
      body: JSON.stringify(body),
    });

    if (res.status === 409 && attempt === 0) {
      continue;
    }

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`GitHub PUT ${filePath} failed (${res.status}): ${errText}`);
    }
    return;
  }
}

export async function readJsonStore<T>(
  relativePath: string,
  fallback: T
): Promise<T> {
  const { configured } = getGitHubConfig();
  if (configured) {
    try {
      const ghFile = await githubGetFile(relativePath);
      if (ghFile) {
        return JSON.parse(ghFile.content.toString("utf8")) as T;
      }
    } catch {
      // fall through to local file / default
    }
  }

  try {
    const localPath = path.join(process.cwd(), relativePath);
    const raw = await fs.readFile(localPath, "utf8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export async function writeJsonStore<T>(
  relativePath: string,
  data: T,
  commitMessage: string
): Promise<{ persistedTo: "github" | "local" }> {
  const jsonStr = JSON.stringify(data, null, 2);
  const { configured } = getGitHubConfig();

  if (configured) {
    await githubPutFile(
      relativePath,
      Buffer.from(jsonStr, "utf8"),
      commitMessage
    );
    return { persistedTo: "github" };
  }

  // Local fallback only when running outside read-only Vercel runtime
  if (process.env.VERCEL) {
    throw new Error(
      "GITHUB_TOKEN is not configured in Vercel Environment Variables."
    );
  }

  const localPath = path.join(process.cwd(), relativePath);
  await fs.mkdir(path.dirname(localPath), { recursive: true });
  await fs.writeFile(localPath, jsonStr, "utf8");
  return { persistedTo: "local" };
}

export async function uploadMediaFile(
  relativePublicPath: string,
  buffer: Buffer,
  commitMessage: string
): Promise<{ publicUrl: string; persistedTo: "github" | "local" }> {
  const { configured } = getGitHubConfig();
  const normalized = relativePublicPath.replace(/^\/+/, "");
  const serveUrl = `/api/media/${normalized.replace(/^public\//, "")}`;

  if (configured) {
    await githubPutFile(normalized, buffer, commitMessage);
    return { publicUrl: serveUrl, persistedTo: "github" };
  }

  if (process.env.VERCEL) {
    throw new Error(
      "GITHUB_TOKEN is not configured in Vercel Environment Variables."
    );
  }

  const localPath = path.join(process.cwd(), normalized);
  await fs.mkdir(path.dirname(localPath), { recursive: true });
  await fs.writeFile(localPath, buffer);
  return { publicUrl: `/${normalized.replace(/^public\//, "")}`, persistedTo: "local" };
}

export async function readMediaFromStore(
  relativeUnderPublic: string
): Promise<Buffer | null> {
  const clean = relativeUnderPublic.replace(/\.\./g, "").replace(/^\/+/, "");
  const localPath = path.join(process.cwd(), "public", clean);

  try {
    return await fs.readFile(localPath);
  } catch {
    // If newly uploaded to GitHub before Vercel finished redeploying, read from GitHub API
    const ghFile = await githubGetFile(`public/${clean}`).catch(() => null);
    return ghFile ? ghFile.content : null;
  }
}
