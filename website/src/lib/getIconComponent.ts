import React from "react";
import type { ComponentType, LazyExoticComponent } from "react";
import type { IconProps, IconStyle, IconVariant } from "iconkit";
import {
  ICON_GROUP_LAST_NAMES,
  ICON_GROUP_LOADERS,
} from "../generated/icon-loaders";
import { componentName } from "./catalog";

const iconComponents = new Map<
  string,
  LazyExoticComponent<ComponentType<IconProps>>
>();

export function getIconComponent(name: string) {
  const component = componentName(name);
  const cached = iconComponents.get(component);
  if (cached) return cached;

  const groupIndex = ICON_GROUP_LAST_NAMES.findIndex(
    (lastName) => component <= lastName,
  );
  const loadGroup = ICON_GROUP_LOADERS[groupIndex];
  if (!loadGroup) throw new Error(`Iconkit does not export an icon named "${name}".`);

  const Icon = React.lazy(async () => {
    const { ICON_GROUP } = await loadGroup();
    const icon = ICON_GROUP[component];
    if (!icon) throw new Error(`Iconkit does not export an icon named "${name}".`);
    return { default: icon };
  });
  iconComponents.set(component, Icon);
  return Icon;
}

export function resolveIconStyle(value: string): IconStyle {
  return value as IconStyle;
}

export function resolveIconVariant(value: string): IconVariant | undefined {
  return value ? value as IconVariant : undefined;
}
