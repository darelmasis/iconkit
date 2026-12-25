import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceHushedIconLight as FaceHushedIconLightClassic, FaceHushedIconRegular as FaceHushedIconRegularClassic, FaceHushedIconSolid as FaceHushedIconSolidClassic, FaceHushedIconThin as FaceHushedIconThinClassic } from "../static/classic/f.js";
import { FaceHushedIconDefault as FaceHushedIconDefaultDuotone, FaceHushedIconLight as FaceHushedIconLightDuotone, FaceHushedIconRegular as FaceHushedIconRegularDuotone, FaceHushedIconThin as FaceHushedIconThinDuotone } from "../static/duotone/f.js";
import { FaceHushedIconLight as FaceHushedIconLightSharp, FaceHushedIconRegular as FaceHushedIconRegularSharp, FaceHushedIconSolid as FaceHushedIconSolidSharp, FaceHushedIconThin as FaceHushedIconThinSharp } from "../static/sharp/f.js";
import { FaceHushedIconLight as FaceHushedIconLightSharpDuotone, FaceHushedIconRegular as FaceHushedIconRegularSharpDuotone, FaceHushedIconSolid as FaceHushedIconSolidSharpDuotone, FaceHushedIconThin as FaceHushedIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceHushedIconLightClassic,
    "regular": FaceHushedIconRegularClassic,
    "solid": FaceHushedIconSolidClassic,
    "thin": FaceHushedIconThinClassic,
  },
  "duotone": {
    "default": FaceHushedIconDefaultDuotone,
    "light": FaceHushedIconLightDuotone,
    "regular": FaceHushedIconRegularDuotone,
    "thin": FaceHushedIconThinDuotone,
  },
  "sharp": {
    "light": FaceHushedIconLightSharp,
    "regular": FaceHushedIconRegularSharp,
    "solid": FaceHushedIconSolidSharp,
    "thin": FaceHushedIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceHushedIconLightSharpDuotone,
    "regular": FaceHushedIconRegularSharpDuotone,
    "solid": FaceHushedIconSolidSharpDuotone,
    "thin": FaceHushedIconThinSharpDuotone,
  },
};

export const FaceHushedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
