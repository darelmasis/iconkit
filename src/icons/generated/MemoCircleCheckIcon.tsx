import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MemoCircleCheckIconLight as MemoCircleCheckIconLightClassic, MemoCircleCheckIconRegular as MemoCircleCheckIconRegularClassic, MemoCircleCheckIconSolid as MemoCircleCheckIconSolidClassic, MemoCircleCheckIconThin as MemoCircleCheckIconThinClassic } from "../static/classic/m.js";
import { MemoCircleCheckIconDefault as MemoCircleCheckIconDefaultDuotone, MemoCircleCheckIconLight as MemoCircleCheckIconLightDuotone, MemoCircleCheckIconRegular as MemoCircleCheckIconRegularDuotone, MemoCircleCheckIconThin as MemoCircleCheckIconThinDuotone } from "../static/duotone/m.js";
import { MemoCircleCheckIconLight as MemoCircleCheckIconLightSharp, MemoCircleCheckIconRegular as MemoCircleCheckIconRegularSharp, MemoCircleCheckIconSolid as MemoCircleCheckIconSolidSharp, MemoCircleCheckIconThin as MemoCircleCheckIconThinSharp } from "../static/sharp/m.js";
import { MemoCircleCheckIconLight as MemoCircleCheckIconLightSharpDuotone, MemoCircleCheckIconRegular as MemoCircleCheckIconRegularSharpDuotone, MemoCircleCheckIconSolid as MemoCircleCheckIconSolidSharpDuotone, MemoCircleCheckIconThin as MemoCircleCheckIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MemoCircleCheckIconLightClassic,
    "regular": MemoCircleCheckIconRegularClassic,
    "solid": MemoCircleCheckIconSolidClassic,
    "thin": MemoCircleCheckIconThinClassic,
  },
  "duotone": {
    "default": MemoCircleCheckIconDefaultDuotone,
    "light": MemoCircleCheckIconLightDuotone,
    "regular": MemoCircleCheckIconRegularDuotone,
    "thin": MemoCircleCheckIconThinDuotone,
  },
  "sharp": {
    "light": MemoCircleCheckIconLightSharp,
    "regular": MemoCircleCheckIconRegularSharp,
    "solid": MemoCircleCheckIconSolidSharp,
    "thin": MemoCircleCheckIconThinSharp,
  },
  "sharp-duotone": {
    "light": MemoCircleCheckIconLightSharpDuotone,
    "regular": MemoCircleCheckIconRegularSharpDuotone,
    "solid": MemoCircleCheckIconSolidSharpDuotone,
    "thin": MemoCircleCheckIconThinSharpDuotone,
  },
};

export const MemoCircleCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
