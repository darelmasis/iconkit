import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SignalIconRegular as SignalIconRegularChisel } from "../static/chisel/s.js";
import { SignalIconLight as SignalIconLightClassic, SignalIconRegular as SignalIconRegularClassic, SignalIconSolid as SignalIconSolidClassic, SignalIconThin as SignalIconThinClassic } from "../static/classic/s.js";
import { SignalIconDefault as SignalIconDefaultDuotone, SignalIconLight as SignalIconLightDuotone, SignalIconRegular as SignalIconRegularDuotone, SignalIconThin as SignalIconThinDuotone } from "../static/duotone/s.js";
import { SignalIconRegular as SignalIconRegularPixel } from "../static/pixel/s.js";
import { SignalIconLight as SignalIconLightSharp, SignalIconRegular as SignalIconRegularSharp, SignalIconSolid as SignalIconSolidSharp, SignalIconThin as SignalIconThinSharp } from "../static/sharp/s.js";
import { SignalIconLight as SignalIconLightSharpDuotone, SignalIconRegular as SignalIconRegularSharpDuotone, SignalIconSolid as SignalIconSolidSharpDuotone, SignalIconThin as SignalIconThinSharpDuotone } from "../static/sharp-duotone/s.js";
import { SignalIconDuoRegular as SignalIconDuoRegularSlab, SignalIconPressDuoRegular as SignalIconPressDuoRegularSlab, SignalIconPressRegular as SignalIconPressRegularSlab, SignalIconRegular as SignalIconRegularSlab } from "../static/slab/s.js";
import { SignalIconLight as SignalIconLightThumbprint } from "../static/thumbprint/s.js";
import { SignalIconDuoSemibold as SignalIconDuoSemiboldUtility, SignalIconFillSemibold as SignalIconFillSemiboldUtility, SignalIconSemibold as SignalIconSemiboldUtility } from "../static/utility/s.js";
import { SignalIconSemibold as SignalIconSemiboldWhiteboard } from "../static/whiteboard/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": SignalIconRegularChisel,
  },
  "classic": {
    "light": SignalIconLightClassic,
    "regular": SignalIconRegularClassic,
    "solid": SignalIconSolidClassic,
    "thin": SignalIconThinClassic,
  },
  "duotone": {
    "default": SignalIconDefaultDuotone,
    "light": SignalIconLightDuotone,
    "regular": SignalIconRegularDuotone,
    "thin": SignalIconThinDuotone,
  },
  "pixel": {
    "regular": SignalIconRegularPixel,
  },
  "sharp": {
    "light": SignalIconLightSharp,
    "regular": SignalIconRegularSharp,
    "solid": SignalIconSolidSharp,
    "thin": SignalIconThinSharp,
  },
  "sharp-duotone": {
    "light": SignalIconLightSharpDuotone,
    "regular": SignalIconRegularSharpDuotone,
    "solid": SignalIconSolidSharpDuotone,
    "thin": SignalIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": SignalIconDuoRegularSlab,
    "press-duo-regular": SignalIconPressDuoRegularSlab,
    "press-regular": SignalIconPressRegularSlab,
    "regular": SignalIconRegularSlab,
  },
  "thumbprint": {
    "light": SignalIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": SignalIconDuoSemiboldUtility,
    "fill-semibold": SignalIconFillSemiboldUtility,
    "semibold": SignalIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": SignalIconSemiboldWhiteboard,
  },
};

export const SignalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
