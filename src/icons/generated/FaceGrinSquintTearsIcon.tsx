import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceGrinSquintTearsIconLight as FaceGrinSquintTearsIconLightClassic, FaceGrinSquintTearsIconRegular as FaceGrinSquintTearsIconRegularClassic, FaceGrinSquintTearsIconSolid as FaceGrinSquintTearsIconSolidClassic, FaceGrinSquintTearsIconThin as FaceGrinSquintTearsIconThinClassic } from "../static/classic/f.js";
import { FaceGrinSquintTearsIconDefault as FaceGrinSquintTearsIconDefaultDuotone, FaceGrinSquintTearsIconLight as FaceGrinSquintTearsIconLightDuotone, FaceGrinSquintTearsIconRegular as FaceGrinSquintTearsIconRegularDuotone, FaceGrinSquintTearsIconThin as FaceGrinSquintTearsIconThinDuotone } from "../static/duotone/f.js";
import { FaceGrinSquintTearsIconLight as FaceGrinSquintTearsIconLightSharp, FaceGrinSquintTearsIconRegular as FaceGrinSquintTearsIconRegularSharp, FaceGrinSquintTearsIconSolid as FaceGrinSquintTearsIconSolidSharp, FaceGrinSquintTearsIconThin as FaceGrinSquintTearsIconThinSharp } from "../static/sharp/f.js";
import { FaceGrinSquintTearsIconLight as FaceGrinSquintTearsIconLightSharpDuotone, FaceGrinSquintTearsIconRegular as FaceGrinSquintTearsIconRegularSharpDuotone, FaceGrinSquintTearsIconSolid as FaceGrinSquintTearsIconSolidSharpDuotone, FaceGrinSquintTearsIconThin as FaceGrinSquintTearsIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceGrinSquintTearsIconLightClassic,
    "regular": FaceGrinSquintTearsIconRegularClassic,
    "solid": FaceGrinSquintTearsIconSolidClassic,
    "thin": FaceGrinSquintTearsIconThinClassic,
  },
  "duotone": {
    "default": FaceGrinSquintTearsIconDefaultDuotone,
    "light": FaceGrinSquintTearsIconLightDuotone,
    "regular": FaceGrinSquintTearsIconRegularDuotone,
    "thin": FaceGrinSquintTearsIconThinDuotone,
  },
  "sharp": {
    "light": FaceGrinSquintTearsIconLightSharp,
    "regular": FaceGrinSquintTearsIconRegularSharp,
    "solid": FaceGrinSquintTearsIconSolidSharp,
    "thin": FaceGrinSquintTearsIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceGrinSquintTearsIconLightSharpDuotone,
    "regular": FaceGrinSquintTearsIconRegularSharpDuotone,
    "solid": FaceGrinSquintTearsIconSolidSharpDuotone,
    "thin": FaceGrinSquintTearsIconThinSharpDuotone,
  },
};

export const FaceGrinSquintTearsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
