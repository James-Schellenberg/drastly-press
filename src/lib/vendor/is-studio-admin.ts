type StudioAdminMetadata = {
  studioAdmin?: boolean;
};

export function isStudioAdmin(
  publicMetadata: StudioAdminMetadata | null | undefined,
): boolean {
  return publicMetadata?.studioAdmin === true;
}
