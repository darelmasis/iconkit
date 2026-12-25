import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ContainerStorageIconLight as ContainerStorageIconLightClassic, ContainerStorageIconRegular as ContainerStorageIconRegularClassic, ContainerStorageIconSolid as ContainerStorageIconSolidClassic, ContainerStorageIconThin as ContainerStorageIconThinClassic } from "../static/classic/c.js";
import { ContainerStorageIconDefault as ContainerStorageIconDefaultDuotone, ContainerStorageIconLight as ContainerStorageIconLightDuotone, ContainerStorageIconRegular as ContainerStorageIconRegularDuotone, ContainerStorageIconThin as ContainerStorageIconThinDuotone } from "../static/duotone/c.js";
import { ContainerStorageIconLight as ContainerStorageIconLightSharp, ContainerStorageIconRegular as ContainerStorageIconRegularSharp, ContainerStorageIconSolid as ContainerStorageIconSolidSharp, ContainerStorageIconThin as ContainerStorageIconThinSharp } from "../static/sharp/c.js";
import { ContainerStorageIconLight as ContainerStorageIconLightSharpDuotone, ContainerStorageIconRegular as ContainerStorageIconRegularSharpDuotone, ContainerStorageIconSolid as ContainerStorageIconSolidSharpDuotone, ContainerStorageIconThin as ContainerStorageIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ContainerStorageIconLightClassic,
    "regular": ContainerStorageIconRegularClassic,
    "solid": ContainerStorageIconSolidClassic,
    "thin": ContainerStorageIconThinClassic,
  },
  "duotone": {
    "default": ContainerStorageIconDefaultDuotone,
    "light": ContainerStorageIconLightDuotone,
    "regular": ContainerStorageIconRegularDuotone,
    "thin": ContainerStorageIconThinDuotone,
  },
  "sharp": {
    "light": ContainerStorageIconLightSharp,
    "regular": ContainerStorageIconRegularSharp,
    "solid": ContainerStorageIconSolidSharp,
    "thin": ContainerStorageIconThinSharp,
  },
  "sharp-duotone": {
    "light": ContainerStorageIconLightSharpDuotone,
    "regular": ContainerStorageIconRegularSharpDuotone,
    "solid": ContainerStorageIconSolidSharpDuotone,
    "thin": ContainerStorageIconThinSharpDuotone,
  },
};

export const ContainerStorageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
