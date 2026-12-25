import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceDowncastSweatIconLight as FaceDowncastSweatIconLightClassic, FaceDowncastSweatIconRegular as FaceDowncastSweatIconRegularClassic, FaceDowncastSweatIconSolid as FaceDowncastSweatIconSolidClassic, FaceDowncastSweatIconThin as FaceDowncastSweatIconThinClassic } from "../static/classic/f.js";
import { FaceDowncastSweatIconDefault as FaceDowncastSweatIconDefaultDuotone, FaceDowncastSweatIconLight as FaceDowncastSweatIconLightDuotone, FaceDowncastSweatIconRegular as FaceDowncastSweatIconRegularDuotone, FaceDowncastSweatIconThin as FaceDowncastSweatIconThinDuotone } from "../static/duotone/f.js";
import { FaceDowncastSweatIconLight as FaceDowncastSweatIconLightSharp, FaceDowncastSweatIconRegular as FaceDowncastSweatIconRegularSharp, FaceDowncastSweatIconSolid as FaceDowncastSweatIconSolidSharp, FaceDowncastSweatIconThin as FaceDowncastSweatIconThinSharp } from "../static/sharp/f.js";
import { FaceDowncastSweatIconLight as FaceDowncastSweatIconLightSharpDuotone, FaceDowncastSweatIconRegular as FaceDowncastSweatIconRegularSharpDuotone, FaceDowncastSweatIconSolid as FaceDowncastSweatIconSolidSharpDuotone, FaceDowncastSweatIconThin as FaceDowncastSweatIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceDowncastSweatIconLightClassic,
    "regular": FaceDowncastSweatIconRegularClassic,
    "solid": FaceDowncastSweatIconSolidClassic,
    "thin": FaceDowncastSweatIconThinClassic,
  },
  "duotone": {
    "default": FaceDowncastSweatIconDefaultDuotone,
    "light": FaceDowncastSweatIconLightDuotone,
    "regular": FaceDowncastSweatIconRegularDuotone,
    "thin": FaceDowncastSweatIconThinDuotone,
  },
  "sharp": {
    "light": FaceDowncastSweatIconLightSharp,
    "regular": FaceDowncastSweatIconRegularSharp,
    "solid": FaceDowncastSweatIconSolidSharp,
    "thin": FaceDowncastSweatIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceDowncastSweatIconLightSharpDuotone,
    "regular": FaceDowncastSweatIconRegularSharpDuotone,
    "solid": FaceDowncastSweatIconSolidSharpDuotone,
    "thin": FaceDowncastSweatIconThinSharpDuotone,
  },
};

export const FaceDowncastSweatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
