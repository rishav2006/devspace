import fs from 'fs/promises';
import path from 'path';

const WORKSPACES_ROOT = path.resolve(process.cwd(), 'workspace');
const IGNORED = new Set(['node_modules', 'git', '.next', 'cache']);

export interface FileNode {
    name: string;
    path: string;
    type: 'file' | 'folder';
    children?: FileNode[];
};

export const resolvePath = (projectCodeName: string, relativePath = "") => {
    const projectRoot = path.resolve(WORKSPACES_ROOT, projectCodeName);
    const targetPath = path.resolve(projectRoot, relativePath);

    if(targetPath !== projectRoot && !targetPath.startsWith(projectRoot + path.sep)){
        throw new Error("Invalid path: directory traversal detected");
    }

    return {projectRoot, targetPath};
};

export const getFileTree = async (projectCodeName: string, relativeDir = "") : Promise<FileNode[]> => {
    const {projectRoot, targetPath} = resolvePath(projectCodeName, relativeDir);
    const entries = await fs.readdir(targetPath, {withFileTypes: true});

    const nodes: FileNode[] = [];

    for(const entry of entries){
        if(IGNORED.has(entry.name)) continue;

        const fullPath = path.join(targetPath, entry.name);
        const relPath = path.relative(projectRoot, fullPath).replace(/\\/g, '/');

        if(entry.isDirectory()){
            nodes.push({
                name: entry.name,
                path: relPath,
                type: 'folder',
                children: await getFileTree(projectCodeName, relPath),
            });
        }else{
            nodes.push({
                name: entry.name,
                path: relPath,
                type: 'file',
            });
        };
    };

    return nodes.sort((a, b) => {
        if(a.type !== b.type) return a.type === 'folder' ? -1 : 1;
        return a.name.localeCompare(b.name);
    });
};

export const readFileContents = async (projectCodeName: string, relativePath: string) => {
    const {targetPath} = resolvePath(projectCodeName, relativePath);
    return fs.readFile(targetPath, 'utf-8');
}

export const writeFileContent = async (projectCodeName: string, relativePath: string, content: string) => {
    const {targetPath} = resolvePath(projectCodeName, relativePath);
    await fs.mkdir(path.dirname(targetPath), {recursive: true});
    await fs.writeFile(targetPath, content, "utf-8");
}

export async function createEntry(
  projectCodeName: string,
  relativePath: string,
  type: "file" | "folder",
) {
  const { targetPath } = resolvePath(projectCodeName, relativePath);
  if (type === "folder") {
    await fs.mkdir(targetPath, { recursive: true });
  } else {
    await fs.mkdir(path.dirname(targetPath), { recursive: true });
    await fs.writeFile(targetPath, "", { flag: "wx" });
  }
}