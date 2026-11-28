import roles from "@/data/roles";
import users from "@/data/users";

const STAFF_ROLE_IDS = ["role-reporter", "role-editor", "role-admin"];

export async function getRoles() {
  return roles.map((role) => ({ id: role.id, name: role.name }));
}

export async function getUsersForAdmin() {
  return users
    .map((user) => {
      const role = roles.find((item) => item.id === user.roleId);
      return {
        id: user.id,
        name: user.name,
        email: user.email,
        roleId: user.roleId,
        roleName: role ? role.name : "Reader",
        status: user.status,
        createdAt: user.createdAt,
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

export async function isRole(roleId) {
  return roles.some((role) => role.id === roleId);
}

export async function updateUserAccess(userId, { roleId, status }) {
  const user = users.find((item) => item.id === userId);
  if (!user) return false;

  user.roleId = roleId;
  user.status = status;
  user.twoFactorEnabled = STAFF_ROLE_IDS.includes(roleId);
  return true;
}
