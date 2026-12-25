import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BringFrontIconLight as BringFrontIconLightClassic, BringFrontIconRegular as BringFrontIconRegularClassic, BringFrontIconSolid as BringFrontIconSolidClassic, BringFrontIconThin as BringFrontIconThinClassic } from "../static/classic/b.js";
import { BringFrontIconDefault as BringFrontIconDefaultDuotone, BringFrontIconLight as BringFrontIconLightDuotone, BringFrontIconRegular as BringFrontIconRegularDuotone, BringFrontIconThin as BringFrontIconThinDuotone } from "../static/duotone/b.js";
import { BringFrontIconLight as BringFrontIconLightSharp, BringFrontIconRegular as BringFrontIconRegularSharp, BringFrontIconSolid as BringFrontIconSolidSharp, BringFrontIconThin as BringFrontIconThinSharp } from "../static/sharp/b.js";
import { BringFrontIconLight as BringFrontIconLightSharpDuotone, BringFrontIconRegular as BringFrontIconRegularSharpDuotone, BringFrontIconSolid as BringFrontIconSolidSharpDuotone, BringFrontIconThin as BringFrontIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BringFrontIconLightClassic,
    "regular": BringFrontIconRegularClassic,
    "solid": BringFrontIconSolidClassic,
    "thin": BringFrontIconThinClassic,
  },
  "duotone": {
    "default": BringFrontIconDefaultDuotone,
    "light": BringFrontIconLightDuotone,
    "regular": BringFrontIconRegularDuotone,
    "thin": BringFrontIconThinDuotone,
  },
  "sharp": {
    "light": BringFrontIconLightSharp,
    "regular": BringFrontIconRegularSharp,
    "solid": BringFrontIconSolidSharp,
    "thin": BringFrontIconThinSharp,
  },
  "sharp-duotone": {
    "light": BringFrontIconLightSharpDuotone,
    "regular": BringFrontIconRegularSharpDuotone,
    "solid": BringFrontIconSolidSharpDuotone,
    "thin": BringFrontIconThinSharpDuotone,
  },
};

export const BringFrontIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
