import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MaskFaceIconLight as MaskFaceIconLightClassic, MaskFaceIconRegular as MaskFaceIconRegularClassic, MaskFaceIconSolid as MaskFaceIconSolidClassic, MaskFaceIconThin as MaskFaceIconThinClassic } from "../static/classic/m.js";
import { MaskFaceIconDefault as MaskFaceIconDefaultDuotone, MaskFaceIconLight as MaskFaceIconLightDuotone, MaskFaceIconRegular as MaskFaceIconRegularDuotone, MaskFaceIconThin as MaskFaceIconThinDuotone } from "../static/duotone/m.js";
import { MaskFaceIconLight as MaskFaceIconLightSharp, MaskFaceIconRegular as MaskFaceIconRegularSharp, MaskFaceIconSolid as MaskFaceIconSolidSharp, MaskFaceIconThin as MaskFaceIconThinSharp } from "../static/sharp/m.js";
import { MaskFaceIconLight as MaskFaceIconLightSharpDuotone, MaskFaceIconRegular as MaskFaceIconRegularSharpDuotone, MaskFaceIconSolid as MaskFaceIconSolidSharpDuotone, MaskFaceIconThin as MaskFaceIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MaskFaceIconLightClassic,
    "regular": MaskFaceIconRegularClassic,
    "solid": MaskFaceIconSolidClassic,
    "thin": MaskFaceIconThinClassic,
  },
  "duotone": {
    "default": MaskFaceIconDefaultDuotone,
    "light": MaskFaceIconLightDuotone,
    "regular": MaskFaceIconRegularDuotone,
    "thin": MaskFaceIconThinDuotone,
  },
  "sharp": {
    "light": MaskFaceIconLightSharp,
    "regular": MaskFaceIconRegularSharp,
    "solid": MaskFaceIconSolidSharp,
    "thin": MaskFaceIconThinSharp,
  },
  "sharp-duotone": {
    "light": MaskFaceIconLightSharpDuotone,
    "regular": MaskFaceIconRegularSharpDuotone,
    "solid": MaskFaceIconSolidSharpDuotone,
    "thin": MaskFaceIconThinSharpDuotone,
  },
};

export const MaskFaceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
