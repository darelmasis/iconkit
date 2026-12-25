import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceGrinBeamSweatIconLight as FaceGrinBeamSweatIconLightClassic, FaceGrinBeamSweatIconRegular as FaceGrinBeamSweatIconRegularClassic, FaceGrinBeamSweatIconSolid as FaceGrinBeamSweatIconSolidClassic, FaceGrinBeamSweatIconThin as FaceGrinBeamSweatIconThinClassic } from "../static/classic/f.js";
import { FaceGrinBeamSweatIconDefault as FaceGrinBeamSweatIconDefaultDuotone, FaceGrinBeamSweatIconLight as FaceGrinBeamSweatIconLightDuotone, FaceGrinBeamSweatIconRegular as FaceGrinBeamSweatIconRegularDuotone, FaceGrinBeamSweatIconThin as FaceGrinBeamSweatIconThinDuotone } from "../static/duotone/f.js";
import { FaceGrinBeamSweatIconLight as FaceGrinBeamSweatIconLightSharp, FaceGrinBeamSweatIconRegular as FaceGrinBeamSweatIconRegularSharp, FaceGrinBeamSweatIconSolid as FaceGrinBeamSweatIconSolidSharp, FaceGrinBeamSweatIconThin as FaceGrinBeamSweatIconThinSharp } from "../static/sharp/f.js";
import { FaceGrinBeamSweatIconLight as FaceGrinBeamSweatIconLightSharpDuotone, FaceGrinBeamSweatIconRegular as FaceGrinBeamSweatIconRegularSharpDuotone, FaceGrinBeamSweatIconSolid as FaceGrinBeamSweatIconSolidSharpDuotone, FaceGrinBeamSweatIconThin as FaceGrinBeamSweatIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceGrinBeamSweatIconLightClassic,
    "regular": FaceGrinBeamSweatIconRegularClassic,
    "solid": FaceGrinBeamSweatIconSolidClassic,
    "thin": FaceGrinBeamSweatIconThinClassic,
  },
  "duotone": {
    "default": FaceGrinBeamSweatIconDefaultDuotone,
    "light": FaceGrinBeamSweatIconLightDuotone,
    "regular": FaceGrinBeamSweatIconRegularDuotone,
    "thin": FaceGrinBeamSweatIconThinDuotone,
  },
  "sharp": {
    "light": FaceGrinBeamSweatIconLightSharp,
    "regular": FaceGrinBeamSweatIconRegularSharp,
    "solid": FaceGrinBeamSweatIconSolidSharp,
    "thin": FaceGrinBeamSweatIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceGrinBeamSweatIconLightSharpDuotone,
    "regular": FaceGrinBeamSweatIconRegularSharpDuotone,
    "solid": FaceGrinBeamSweatIconSolidSharpDuotone,
    "thin": FaceGrinBeamSweatIconThinSharpDuotone,
  },
};

export const FaceGrinBeamSweatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
