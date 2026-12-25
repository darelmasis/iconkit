import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DropletSlashIconLight as DropletSlashIconLightClassic, DropletSlashIconRegular as DropletSlashIconRegularClassic, DropletSlashIconSolid as DropletSlashIconSolidClassic, DropletSlashIconThin as DropletSlashIconThinClassic } from "../static/classic/d.js";
import { DropletSlashIconDefault as DropletSlashIconDefaultDuotone, DropletSlashIconLight as DropletSlashIconLightDuotone, DropletSlashIconRegular as DropletSlashIconRegularDuotone, DropletSlashIconThin as DropletSlashIconThinDuotone } from "../static/duotone/d.js";
import { DropletSlashIconLight as DropletSlashIconLightSharp, DropletSlashIconRegular as DropletSlashIconRegularSharp, DropletSlashIconSolid as DropletSlashIconSolidSharp, DropletSlashIconThin as DropletSlashIconThinSharp } from "../static/sharp/d.js";
import { DropletSlashIconLight as DropletSlashIconLightSharpDuotone, DropletSlashIconRegular as DropletSlashIconRegularSharpDuotone, DropletSlashIconSolid as DropletSlashIconSolidSharpDuotone, DropletSlashIconThin as DropletSlashIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DropletSlashIconLightClassic,
    "regular": DropletSlashIconRegularClassic,
    "solid": DropletSlashIconSolidClassic,
    "thin": DropletSlashIconThinClassic,
  },
  "duotone": {
    "default": DropletSlashIconDefaultDuotone,
    "light": DropletSlashIconLightDuotone,
    "regular": DropletSlashIconRegularDuotone,
    "thin": DropletSlashIconThinDuotone,
  },
  "sharp": {
    "light": DropletSlashIconLightSharp,
    "regular": DropletSlashIconRegularSharp,
    "solid": DropletSlashIconSolidSharp,
    "thin": DropletSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": DropletSlashIconLightSharpDuotone,
    "regular": DropletSlashIconRegularSharpDuotone,
    "solid": DropletSlashIconSolidSharpDuotone,
    "thin": DropletSlashIconThinSharpDuotone,
  },
};

export const DropletSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
