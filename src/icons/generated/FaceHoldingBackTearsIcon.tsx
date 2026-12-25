import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceHoldingBackTearsIconLight as FaceHoldingBackTearsIconLightClassic, FaceHoldingBackTearsIconRegular as FaceHoldingBackTearsIconRegularClassic, FaceHoldingBackTearsIconSolid as FaceHoldingBackTearsIconSolidClassic, FaceHoldingBackTearsIconThin as FaceHoldingBackTearsIconThinClassic } from "../static/classic/f.js";
import { FaceHoldingBackTearsIconDefault as FaceHoldingBackTearsIconDefaultDuotone, FaceHoldingBackTearsIconLight as FaceHoldingBackTearsIconLightDuotone, FaceHoldingBackTearsIconRegular as FaceHoldingBackTearsIconRegularDuotone, FaceHoldingBackTearsIconThin as FaceHoldingBackTearsIconThinDuotone } from "../static/duotone/f.js";
import { FaceHoldingBackTearsIconLight as FaceHoldingBackTearsIconLightSharp, FaceHoldingBackTearsIconRegular as FaceHoldingBackTearsIconRegularSharp, FaceHoldingBackTearsIconSolid as FaceHoldingBackTearsIconSolidSharp, FaceHoldingBackTearsIconThin as FaceHoldingBackTearsIconThinSharp } from "../static/sharp/f.js";
import { FaceHoldingBackTearsIconLight as FaceHoldingBackTearsIconLightSharpDuotone, FaceHoldingBackTearsIconRegular as FaceHoldingBackTearsIconRegularSharpDuotone, FaceHoldingBackTearsIconSolid as FaceHoldingBackTearsIconSolidSharpDuotone, FaceHoldingBackTearsIconThin as FaceHoldingBackTearsIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceHoldingBackTearsIconLightClassic,
    "regular": FaceHoldingBackTearsIconRegularClassic,
    "solid": FaceHoldingBackTearsIconSolidClassic,
    "thin": FaceHoldingBackTearsIconThinClassic,
  },
  "duotone": {
    "default": FaceHoldingBackTearsIconDefaultDuotone,
    "light": FaceHoldingBackTearsIconLightDuotone,
    "regular": FaceHoldingBackTearsIconRegularDuotone,
    "thin": FaceHoldingBackTearsIconThinDuotone,
  },
  "sharp": {
    "light": FaceHoldingBackTearsIconLightSharp,
    "regular": FaceHoldingBackTearsIconRegularSharp,
    "solid": FaceHoldingBackTearsIconSolidSharp,
    "thin": FaceHoldingBackTearsIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceHoldingBackTearsIconLightSharpDuotone,
    "regular": FaceHoldingBackTearsIconRegularSharpDuotone,
    "solid": FaceHoldingBackTearsIconSolidSharpDuotone,
    "thin": FaceHoldingBackTearsIconThinSharpDuotone,
  },
};

export const FaceHoldingBackTearsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
