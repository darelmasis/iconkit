import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceHandYawnIconLight as FaceHandYawnIconLightClassic, FaceHandYawnIconRegular as FaceHandYawnIconRegularClassic, FaceHandYawnIconSolid as FaceHandYawnIconSolidClassic, FaceHandYawnIconThin as FaceHandYawnIconThinClassic } from "../static/classic/f.js";
import { FaceHandYawnIconDefault as FaceHandYawnIconDefaultDuotone, FaceHandYawnIconLight as FaceHandYawnIconLightDuotone, FaceHandYawnIconRegular as FaceHandYawnIconRegularDuotone, FaceHandYawnIconThin as FaceHandYawnIconThinDuotone } from "../static/duotone/f.js";
import { FaceHandYawnIconLight as FaceHandYawnIconLightSharp, FaceHandYawnIconRegular as FaceHandYawnIconRegularSharp, FaceHandYawnIconSolid as FaceHandYawnIconSolidSharp, FaceHandYawnIconThin as FaceHandYawnIconThinSharp } from "../static/sharp/f.js";
import { FaceHandYawnIconLight as FaceHandYawnIconLightSharpDuotone, FaceHandYawnIconRegular as FaceHandYawnIconRegularSharpDuotone, FaceHandYawnIconSolid as FaceHandYawnIconSolidSharpDuotone, FaceHandYawnIconThin as FaceHandYawnIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceHandYawnIconLightClassic,
    "regular": FaceHandYawnIconRegularClassic,
    "solid": FaceHandYawnIconSolidClassic,
    "thin": FaceHandYawnIconThinClassic,
  },
  "duotone": {
    "default": FaceHandYawnIconDefaultDuotone,
    "light": FaceHandYawnIconLightDuotone,
    "regular": FaceHandYawnIconRegularDuotone,
    "thin": FaceHandYawnIconThinDuotone,
  },
  "sharp": {
    "light": FaceHandYawnIconLightSharp,
    "regular": FaceHandYawnIconRegularSharp,
    "solid": FaceHandYawnIconSolidSharp,
    "thin": FaceHandYawnIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceHandYawnIconLightSharpDuotone,
    "regular": FaceHandYawnIconRegularSharpDuotone,
    "solid": FaceHandYawnIconSolidSharpDuotone,
    "thin": FaceHandYawnIconThinSharpDuotone,
  },
};

export const FaceHandYawnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
