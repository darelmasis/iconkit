import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceGrinSquintIconLight as FaceGrinSquintIconLightClassic, FaceGrinSquintIconRegular as FaceGrinSquintIconRegularClassic, FaceGrinSquintIconSolid as FaceGrinSquintIconSolidClassic, FaceGrinSquintIconThin as FaceGrinSquintIconThinClassic } from "../static/classic/f.js";
import { FaceGrinSquintIconDefault as FaceGrinSquintIconDefaultDuotone, FaceGrinSquintIconLight as FaceGrinSquintIconLightDuotone, FaceGrinSquintIconRegular as FaceGrinSquintIconRegularDuotone, FaceGrinSquintIconThin as FaceGrinSquintIconThinDuotone } from "../static/duotone/f.js";
import { FaceGrinSquintIconLight as FaceGrinSquintIconLightSharp, FaceGrinSquintIconRegular as FaceGrinSquintIconRegularSharp, FaceGrinSquintIconSolid as FaceGrinSquintIconSolidSharp, FaceGrinSquintIconThin as FaceGrinSquintIconThinSharp } from "../static/sharp/f.js";
import { FaceGrinSquintIconLight as FaceGrinSquintIconLightSharpDuotone, FaceGrinSquintIconRegular as FaceGrinSquintIconRegularSharpDuotone, FaceGrinSquintIconSolid as FaceGrinSquintIconSolidSharpDuotone, FaceGrinSquintIconThin as FaceGrinSquintIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceGrinSquintIconLightClassic,
    "regular": FaceGrinSquintIconRegularClassic,
    "solid": FaceGrinSquintIconSolidClassic,
    "thin": FaceGrinSquintIconThinClassic,
  },
  "duotone": {
    "default": FaceGrinSquintIconDefaultDuotone,
    "light": FaceGrinSquintIconLightDuotone,
    "regular": FaceGrinSquintIconRegularDuotone,
    "thin": FaceGrinSquintIconThinDuotone,
  },
  "sharp": {
    "light": FaceGrinSquintIconLightSharp,
    "regular": FaceGrinSquintIconRegularSharp,
    "solid": FaceGrinSquintIconSolidSharp,
    "thin": FaceGrinSquintIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceGrinSquintIconLightSharpDuotone,
    "regular": FaceGrinSquintIconRegularSharpDuotone,
    "solid": FaceGrinSquintIconSolidSharpDuotone,
    "thin": FaceGrinSquintIconThinSharpDuotone,
  },
};

export const FaceGrinSquintIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
