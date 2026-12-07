function getString(value) {
  return typeof value === "string" ? value.trim() : "";
}

export function getUserDisplayInfo(user) {
  const firstName = getString(user?.firstName);
  const lastName = getString(user?.lastName);
  const fullName =
    getString(user?.name) ||
    [firstName, lastName].filter(Boolean).join(" ") ||
    getString(user?.fullName);
  const email = getString(user?.email);
  const phone = getString(user?.phone);
  const role = getString(user?.role);
  const displayName = fullName || email || phone || "Mon compte";
  const initials = displayName
    .split(/[\s@._-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

  return {
    displayName,
    secondaryInfo: email || phone,
    role: role
      ? role.charAt(0).toUpperCase() + role.slice(1).toLowerCase()
      : "Client",
    initials: initials || "U",
  };
}
