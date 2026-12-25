import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CatSpaceIconLight as CatSpaceIconLightClassic, CatSpaceIconRegular as CatSpaceIconRegularClassic, CatSpaceIconSolid as CatSpaceIconSolidClassic, CatSpaceIconThin as CatSpaceIconThinClassic } from "../static/classic/c.js";
import { CatSpaceIconDefault as CatSpaceIconDefaultDuotone, CatSpaceIconLight as CatSpaceIconLightDuotone, CatSpaceIconRegular as CatSpaceIconRegularDuotone, CatSpaceIconThin as CatSpaceIconThinDuotone } from "../static/duotone/c.js";
import { CatSpaceIconLight as CatSpaceIconLightSharp, CatSpaceIconRegular as CatSpaceIconRegularSharp, CatSpaceIconSolid as CatSpaceIconSolidSharp, CatSpaceIconThin as CatSpaceIconThinSharp } from "../static/sharp/c.js";
import { CatSpaceIconLight as CatSpaceIconLightSharpDuotone, CatSpaceIconRegular as CatSpaceIconRegularSharpDuotone, CatSpaceIconSolid as CatSpaceIconSolidSharpDuotone, CatSpaceIconThin as CatSpaceIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CatSpaceIconLightClassic,
    "regular": CatSpaceIconRegularClassic,
    "solid": CatSpaceIconSolidClassic,
    "thin": CatSpaceIconThinClassic,
  },
  "duotone": {
    "default": CatSpaceIconDefaultDuotone,
    "light": CatSpaceIconLightDuotone,
    "regular": CatSpaceIconRegularDuotone,
    "thin": CatSpaceIconThinDuotone,
  },
  "sharp": {
    "light": CatSpaceIconLightSharp,
    "regular": CatSpaceIconRegularSharp,
    "solid": CatSpaceIconSolidSharp,
    "thin": CatSpaceIconThinSharp,
  },
  "sharp-duotone": {
    "light": CatSpaceIconLightSharpDuotone,
    "regular": CatSpaceIconRegularSharpDuotone,
    "solid": CatSpaceIconSolidSharpDuotone,
    "thin": CatSpaceIconThinSharpDuotone,
  },
};

export const CatSpaceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
