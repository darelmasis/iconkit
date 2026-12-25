import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CrateEmptyIconLight as CrateEmptyIconLightClassic, CrateEmptyIconRegular as CrateEmptyIconRegularClassic, CrateEmptyIconSolid as CrateEmptyIconSolidClassic, CrateEmptyIconThin as CrateEmptyIconThinClassic } from "../static/classic/c.js";
import { CrateEmptyIconDefault as CrateEmptyIconDefaultDuotone, CrateEmptyIconLight as CrateEmptyIconLightDuotone, CrateEmptyIconRegular as CrateEmptyIconRegularDuotone, CrateEmptyIconThin as CrateEmptyIconThinDuotone } from "../static/duotone/c.js";
import { CrateEmptyIconLight as CrateEmptyIconLightSharp, CrateEmptyIconRegular as CrateEmptyIconRegularSharp, CrateEmptyIconSolid as CrateEmptyIconSolidSharp, CrateEmptyIconThin as CrateEmptyIconThinSharp } from "../static/sharp/c.js";
import { CrateEmptyIconLight as CrateEmptyIconLightSharpDuotone, CrateEmptyIconRegular as CrateEmptyIconRegularSharpDuotone, CrateEmptyIconSolid as CrateEmptyIconSolidSharpDuotone, CrateEmptyIconThin as CrateEmptyIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CrateEmptyIconLightClassic,
    "regular": CrateEmptyIconRegularClassic,
    "solid": CrateEmptyIconSolidClassic,
    "thin": CrateEmptyIconThinClassic,
  },
  "duotone": {
    "default": CrateEmptyIconDefaultDuotone,
    "light": CrateEmptyIconLightDuotone,
    "regular": CrateEmptyIconRegularDuotone,
    "thin": CrateEmptyIconThinDuotone,
  },
  "sharp": {
    "light": CrateEmptyIconLightSharp,
    "regular": CrateEmptyIconRegularSharp,
    "solid": CrateEmptyIconSolidSharp,
    "thin": CrateEmptyIconThinSharp,
  },
  "sharp-duotone": {
    "light": CrateEmptyIconLightSharpDuotone,
    "regular": CrateEmptyIconRegularSharpDuotone,
    "solid": CrateEmptyIconSolidSharpDuotone,
    "thin": CrateEmptyIconThinSharpDuotone,
  },
};

export const CrateEmptyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
