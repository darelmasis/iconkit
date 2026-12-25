import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceSmirkingIconLight as FaceSmirkingIconLightClassic, FaceSmirkingIconRegular as FaceSmirkingIconRegularClassic, FaceSmirkingIconSolid as FaceSmirkingIconSolidClassic, FaceSmirkingIconThin as FaceSmirkingIconThinClassic } from "../static/classic/f.js";
import { FaceSmirkingIconDefault as FaceSmirkingIconDefaultDuotone, FaceSmirkingIconLight as FaceSmirkingIconLightDuotone, FaceSmirkingIconRegular as FaceSmirkingIconRegularDuotone, FaceSmirkingIconThin as FaceSmirkingIconThinDuotone } from "../static/duotone/f.js";
import { FaceSmirkingIconLight as FaceSmirkingIconLightSharp, FaceSmirkingIconRegular as FaceSmirkingIconRegularSharp, FaceSmirkingIconSolid as FaceSmirkingIconSolidSharp, FaceSmirkingIconThin as FaceSmirkingIconThinSharp } from "../static/sharp/f.js";
import { FaceSmirkingIconLight as FaceSmirkingIconLightSharpDuotone, FaceSmirkingIconRegular as FaceSmirkingIconRegularSharpDuotone, FaceSmirkingIconSolid as FaceSmirkingIconSolidSharpDuotone, FaceSmirkingIconThin as FaceSmirkingIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceSmirkingIconLightClassic,
    "regular": FaceSmirkingIconRegularClassic,
    "solid": FaceSmirkingIconSolidClassic,
    "thin": FaceSmirkingIconThinClassic,
  },
  "duotone": {
    "default": FaceSmirkingIconDefaultDuotone,
    "light": FaceSmirkingIconLightDuotone,
    "regular": FaceSmirkingIconRegularDuotone,
    "thin": FaceSmirkingIconThinDuotone,
  },
  "sharp": {
    "light": FaceSmirkingIconLightSharp,
    "regular": FaceSmirkingIconRegularSharp,
    "solid": FaceSmirkingIconSolidSharp,
    "thin": FaceSmirkingIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceSmirkingIconLightSharpDuotone,
    "regular": FaceSmirkingIconRegularSharpDuotone,
    "solid": FaceSmirkingIconSolidSharpDuotone,
    "thin": FaceSmirkingIconThinSharpDuotone,
  },
};

export const FaceSmirkingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
