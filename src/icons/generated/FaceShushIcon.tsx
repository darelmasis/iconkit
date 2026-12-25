import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceShushIconLight as FaceShushIconLightClassic, FaceShushIconRegular as FaceShushIconRegularClassic, FaceShushIconSolid as FaceShushIconSolidClassic, FaceShushIconThin as FaceShushIconThinClassic } from "../static/classic/f.js";
import { FaceShushIconDefault as FaceShushIconDefaultDuotone, FaceShushIconLight as FaceShushIconLightDuotone, FaceShushIconRegular as FaceShushIconRegularDuotone, FaceShushIconThin as FaceShushIconThinDuotone } from "../static/duotone/f.js";
import { FaceShushIconLight as FaceShushIconLightSharp, FaceShushIconRegular as FaceShushIconRegularSharp, FaceShushIconSolid as FaceShushIconSolidSharp, FaceShushIconThin as FaceShushIconThinSharp } from "../static/sharp/f.js";
import { FaceShushIconLight as FaceShushIconLightSharpDuotone, FaceShushIconRegular as FaceShushIconRegularSharpDuotone, FaceShushIconSolid as FaceShushIconSolidSharpDuotone, FaceShushIconThin as FaceShushIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceShushIconLightClassic,
    "regular": FaceShushIconRegularClassic,
    "solid": FaceShushIconSolidClassic,
    "thin": FaceShushIconThinClassic,
  },
  "duotone": {
    "default": FaceShushIconDefaultDuotone,
    "light": FaceShushIconLightDuotone,
    "regular": FaceShushIconRegularDuotone,
    "thin": FaceShushIconThinDuotone,
  },
  "sharp": {
    "light": FaceShushIconLightSharp,
    "regular": FaceShushIconRegularSharp,
    "solid": FaceShushIconSolidSharp,
    "thin": FaceShushIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceShushIconLightSharpDuotone,
    "regular": FaceShushIconRegularSharpDuotone,
    "solid": FaceShushIconSolidSharpDuotone,
    "thin": FaceShushIconThinSharpDuotone,
  },
};

export const FaceShushIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
