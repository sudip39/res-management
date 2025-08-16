// Multi-Outlet/Branch Management module (optional)
// Handles centralized dashboard, stock transfers, and reporting

export interface Branch {
  id: string;
  name: string;
  location: string;
  manager?: string;
}

let branches: Branch[] = [];

export function upsertBranch(branch: Branch) {
  const idx = branches.findIndex(b => b.id === branch.id);
  if (idx > -1) {
    branches[idx] = branch;
  } else {
    branches.push(branch);
  }
}

export function getBranches(): Branch[] {
  return branches;
}
