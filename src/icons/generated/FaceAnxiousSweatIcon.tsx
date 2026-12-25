import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceAnxiousSweatIconLight as FaceAnxiousSweatIconLightClassic, FaceAnxiousSweatIconRegular as FaceAnxiousSweatIconRegularClassic, FaceAnxiousSweatIconSolid as FaceAnxiousSweatIconSolidClassic, FaceAnxiousSweatIconThin as FaceAnxiousSweatIconThinClassic } from "../static/classic/f.js";
import { FaceAnxiousSweatIconDefault as FaceAnxiousSweatIconDefaultDuotone, FaceAnxiousSweatIconLight as FaceAnxiousSweatIconLightDuotone, FaceAnxiousSweatIconRegular as FaceAnxiousSweatIconRegularDuotone, FaceAnxiousSweatIconThin as FaceAnxiousSweatIconThinDuotone } from "../static/duotone/f.js";
import { FaceAnxiousSweatIconLight as FaceAnxiousSweatIconLightSharp, FaceAnxiousSweatIconRegular as FaceAnxiousSweatIconRegularSharp, FaceAnxiousSweatIconSolid as FaceAnxiousSweatIconSolidSharp, FaceAnxiousSweatIconThin as FaceAnxiousSweatIconThinSharp } from "../static/sharp/f.js";
import { FaceAnxiousSweatIconLight as FaceAnxiousSweatIconLightSharpDuotone, FaceAnxiousSweatIconRegular as FaceAnxiousSweatIconRegularSharpDuotone, FaceAnxiousSweatIconSolid as FaceAnxiousSweatIconSolidSharpDuotone, FaceAnxiousSweatIconThin as FaceAnxiousSweatIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceAnxiousSweatIconLightClassic,
    "regular": FaceAnxiousSweatIconRegularClassic,
    "solid": FaceAnxiousSweatIconSolidClassic,
    "thin": FaceAnxiousSweatIconThinClassic,
  },
  "duotone": {
    "default": FaceAnxiousSweatIconDefaultDuotone,
    "light": FaceAnxiousSweatIconLightDuotone,
    "regular": FaceAnxiousSweatIconRegularDuotone,
    "thin": FaceAnxiousSweatIconThinDuotone,
  },
  "sharp": {
    "light": FaceAnxiousSweatIconLightSharp,
    "regular": FaceAnxiousSweatIconRegularSharp,
    "solid": FaceAnxiousSweatIconSolidSharp,
    "thin": FaceAnxiousSweatIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceAnxiousSweatIconLightSharpDuotone,
    "regular": FaceAnxiousSweatIconRegularSharpDuotone,
    "solid": FaceAnxiousSweatIconSolidSharpDuotone,
    "thin": FaceAnxiousSweatIconThinSharpDuotone,
  },
};

export const FaceAnxiousSweatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
