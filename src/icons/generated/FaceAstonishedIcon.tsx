import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceAstonishedIconLight as FaceAstonishedIconLightClassic, FaceAstonishedIconRegular as FaceAstonishedIconRegularClassic, FaceAstonishedIconSolid as FaceAstonishedIconSolidClassic, FaceAstonishedIconThin as FaceAstonishedIconThinClassic } from "../static/classic/f.js";
import { FaceAstonishedIconDefault as FaceAstonishedIconDefaultDuotone, FaceAstonishedIconLight as FaceAstonishedIconLightDuotone, FaceAstonishedIconRegular as FaceAstonishedIconRegularDuotone, FaceAstonishedIconThin as FaceAstonishedIconThinDuotone } from "../static/duotone/f.js";
import { FaceAstonishedIconLight as FaceAstonishedIconLightSharp, FaceAstonishedIconRegular as FaceAstonishedIconRegularSharp, FaceAstonishedIconSolid as FaceAstonishedIconSolidSharp, FaceAstonishedIconThin as FaceAstonishedIconThinSharp } from "../static/sharp/f.js";
import { FaceAstonishedIconLight as FaceAstonishedIconLightSharpDuotone, FaceAstonishedIconRegular as FaceAstonishedIconRegularSharpDuotone, FaceAstonishedIconSolid as FaceAstonishedIconSolidSharpDuotone, FaceAstonishedIconThin as FaceAstonishedIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceAstonishedIconLightClassic,
    "regular": FaceAstonishedIconRegularClassic,
    "solid": FaceAstonishedIconSolidClassic,
    "thin": FaceAstonishedIconThinClassic,
  },
  "duotone": {
    "default": FaceAstonishedIconDefaultDuotone,
    "light": FaceAstonishedIconLightDuotone,
    "regular": FaceAstonishedIconRegularDuotone,
    "thin": FaceAstonishedIconThinDuotone,
  },
  "sharp": {
    "light": FaceAstonishedIconLightSharp,
    "regular": FaceAstonishedIconRegularSharp,
    "solid": FaceAstonishedIconSolidSharp,
    "thin": FaceAstonishedIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceAstonishedIconLightSharpDuotone,
    "regular": FaceAstonishedIconRegularSharpDuotone,
    "solid": FaceAstonishedIconSolidSharpDuotone,
    "thin": FaceAstonishedIconThinSharpDuotone,
  },
};

export const FaceAstonishedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
