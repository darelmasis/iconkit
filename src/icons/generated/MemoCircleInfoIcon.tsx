import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MemoCircleInfoIconLight as MemoCircleInfoIconLightClassic, MemoCircleInfoIconRegular as MemoCircleInfoIconRegularClassic, MemoCircleInfoIconSolid as MemoCircleInfoIconSolidClassic, MemoCircleInfoIconThin as MemoCircleInfoIconThinClassic } from "../static/classic/m.js";
import { MemoCircleInfoIconDefault as MemoCircleInfoIconDefaultDuotone, MemoCircleInfoIconLight as MemoCircleInfoIconLightDuotone, MemoCircleInfoIconRegular as MemoCircleInfoIconRegularDuotone, MemoCircleInfoIconThin as MemoCircleInfoIconThinDuotone } from "../static/duotone/m.js";
import { MemoCircleInfoIconLight as MemoCircleInfoIconLightSharp, MemoCircleInfoIconRegular as MemoCircleInfoIconRegularSharp, MemoCircleInfoIconSolid as MemoCircleInfoIconSolidSharp, MemoCircleInfoIconThin as MemoCircleInfoIconThinSharp } from "../static/sharp/m.js";
import { MemoCircleInfoIconLight as MemoCircleInfoIconLightSharpDuotone, MemoCircleInfoIconRegular as MemoCircleInfoIconRegularSharpDuotone, MemoCircleInfoIconSolid as MemoCircleInfoIconSolidSharpDuotone, MemoCircleInfoIconThin as MemoCircleInfoIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MemoCircleInfoIconLightClassic,
    "regular": MemoCircleInfoIconRegularClassic,
    "solid": MemoCircleInfoIconSolidClassic,
    "thin": MemoCircleInfoIconThinClassic,
  },
  "duotone": {
    "default": MemoCircleInfoIconDefaultDuotone,
    "light": MemoCircleInfoIconLightDuotone,
    "regular": MemoCircleInfoIconRegularDuotone,
    "thin": MemoCircleInfoIconThinDuotone,
  },
  "sharp": {
    "light": MemoCircleInfoIconLightSharp,
    "regular": MemoCircleInfoIconRegularSharp,
    "solid": MemoCircleInfoIconSolidSharp,
    "thin": MemoCircleInfoIconThinSharp,
  },
  "sharp-duotone": {
    "light": MemoCircleInfoIconLightSharpDuotone,
    "regular": MemoCircleInfoIconRegularSharpDuotone,
    "solid": MemoCircleInfoIconSolidSharpDuotone,
    "thin": MemoCircleInfoIconThinSharpDuotone,
  },
};

export const MemoCircleInfoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
