import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChainHorizontalSlashIconLight as ChainHorizontalSlashIconLightClassic, ChainHorizontalSlashIconRegular as ChainHorizontalSlashIconRegularClassic, ChainHorizontalSlashIconSolid as ChainHorizontalSlashIconSolidClassic, ChainHorizontalSlashIconThin as ChainHorizontalSlashIconThinClassic } from "../static/classic/c.js";
import { ChainHorizontalSlashIconDefault as ChainHorizontalSlashIconDefaultDuotone, ChainHorizontalSlashIconLight as ChainHorizontalSlashIconLightDuotone, ChainHorizontalSlashIconRegular as ChainHorizontalSlashIconRegularDuotone, ChainHorizontalSlashIconThin as ChainHorizontalSlashIconThinDuotone } from "../static/duotone/c.js";
import { ChainHorizontalSlashIconLight as ChainHorizontalSlashIconLightSharp, ChainHorizontalSlashIconRegular as ChainHorizontalSlashIconRegularSharp, ChainHorizontalSlashIconSolid as ChainHorizontalSlashIconSolidSharp, ChainHorizontalSlashIconThin as ChainHorizontalSlashIconThinSharp } from "../static/sharp/c.js";
import { ChainHorizontalSlashIconLight as ChainHorizontalSlashIconLightSharpDuotone, ChainHorizontalSlashIconRegular as ChainHorizontalSlashIconRegularSharpDuotone, ChainHorizontalSlashIconSolid as ChainHorizontalSlashIconSolidSharpDuotone, ChainHorizontalSlashIconThin as ChainHorizontalSlashIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChainHorizontalSlashIconLightClassic,
    "regular": ChainHorizontalSlashIconRegularClassic,
    "solid": ChainHorizontalSlashIconSolidClassic,
    "thin": ChainHorizontalSlashIconThinClassic,
  },
  "duotone": {
    "default": ChainHorizontalSlashIconDefaultDuotone,
    "light": ChainHorizontalSlashIconLightDuotone,
    "regular": ChainHorizontalSlashIconRegularDuotone,
    "thin": ChainHorizontalSlashIconThinDuotone,
  },
  "sharp": {
    "light": ChainHorizontalSlashIconLightSharp,
    "regular": ChainHorizontalSlashIconRegularSharp,
    "solid": ChainHorizontalSlashIconSolidSharp,
    "thin": ChainHorizontalSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChainHorizontalSlashIconLightSharpDuotone,
    "regular": ChainHorizontalSlashIconRegularSharpDuotone,
    "solid": ChainHorizontalSlashIconSolidSharpDuotone,
    "thin": ChainHorizontalSlashIconThinSharpDuotone,
  },
};

export const ChainHorizontalSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
