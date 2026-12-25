import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceDisguiseIconLight as FaceDisguiseIconLightClassic, FaceDisguiseIconRegular as FaceDisguiseIconRegularClassic, FaceDisguiseIconSolid as FaceDisguiseIconSolidClassic, FaceDisguiseIconThin as FaceDisguiseIconThinClassic } from "../static/classic/f.js";
import { FaceDisguiseIconDefault as FaceDisguiseIconDefaultDuotone, FaceDisguiseIconLight as FaceDisguiseIconLightDuotone, FaceDisguiseIconRegular as FaceDisguiseIconRegularDuotone, FaceDisguiseIconThin as FaceDisguiseIconThinDuotone } from "../static/duotone/f.js";
import { FaceDisguiseIconLight as FaceDisguiseIconLightSharp, FaceDisguiseIconRegular as FaceDisguiseIconRegularSharp, FaceDisguiseIconSolid as FaceDisguiseIconSolidSharp, FaceDisguiseIconThin as FaceDisguiseIconThinSharp } from "../static/sharp/f.js";
import { FaceDisguiseIconLight as FaceDisguiseIconLightSharpDuotone, FaceDisguiseIconRegular as FaceDisguiseIconRegularSharpDuotone, FaceDisguiseIconSolid as FaceDisguiseIconSolidSharpDuotone, FaceDisguiseIconThin as FaceDisguiseIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceDisguiseIconLightClassic,
    "regular": FaceDisguiseIconRegularClassic,
    "solid": FaceDisguiseIconSolidClassic,
    "thin": FaceDisguiseIconThinClassic,
  },
  "duotone": {
    "default": FaceDisguiseIconDefaultDuotone,
    "light": FaceDisguiseIconLightDuotone,
    "regular": FaceDisguiseIconRegularDuotone,
    "thin": FaceDisguiseIconThinDuotone,
  },
  "sharp": {
    "light": FaceDisguiseIconLightSharp,
    "regular": FaceDisguiseIconRegularSharp,
    "solid": FaceDisguiseIconSolidSharp,
    "thin": FaceDisguiseIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceDisguiseIconLightSharpDuotone,
    "regular": FaceDisguiseIconRegularSharpDuotone,
    "solid": FaceDisguiseIconSolidSharpDuotone,
    "thin": FaceDisguiseIconThinSharpDuotone,
  },
};

export const FaceDisguiseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
