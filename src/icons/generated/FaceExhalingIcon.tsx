import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceExhalingIconLight as FaceExhalingIconLightClassic, FaceExhalingIconRegular as FaceExhalingIconRegularClassic, FaceExhalingIconSolid as FaceExhalingIconSolidClassic, FaceExhalingIconThin as FaceExhalingIconThinClassic } from "../static/classic/f.js";
import { FaceExhalingIconDefault as FaceExhalingIconDefaultDuotone, FaceExhalingIconLight as FaceExhalingIconLightDuotone, FaceExhalingIconRegular as FaceExhalingIconRegularDuotone, FaceExhalingIconThin as FaceExhalingIconThinDuotone } from "../static/duotone/f.js";
import { FaceExhalingIconLight as FaceExhalingIconLightSharp, FaceExhalingIconRegular as FaceExhalingIconRegularSharp, FaceExhalingIconSolid as FaceExhalingIconSolidSharp, FaceExhalingIconThin as FaceExhalingIconThinSharp } from "../static/sharp/f.js";
import { FaceExhalingIconLight as FaceExhalingIconLightSharpDuotone, FaceExhalingIconRegular as FaceExhalingIconRegularSharpDuotone, FaceExhalingIconSolid as FaceExhalingIconSolidSharpDuotone, FaceExhalingIconThin as FaceExhalingIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceExhalingIconLightClassic,
    "regular": FaceExhalingIconRegularClassic,
    "solid": FaceExhalingIconSolidClassic,
    "thin": FaceExhalingIconThinClassic,
  },
  "duotone": {
    "default": FaceExhalingIconDefaultDuotone,
    "light": FaceExhalingIconLightDuotone,
    "regular": FaceExhalingIconRegularDuotone,
    "thin": FaceExhalingIconThinDuotone,
  },
  "sharp": {
    "light": FaceExhalingIconLightSharp,
    "regular": FaceExhalingIconRegularSharp,
    "solid": FaceExhalingIconSolidSharp,
    "thin": FaceExhalingIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceExhalingIconLightSharpDuotone,
    "regular": FaceExhalingIconRegularSharpDuotone,
    "solid": FaceExhalingIconSolidSharpDuotone,
    "thin": FaceExhalingIconThinSharpDuotone,
  },
};

export const FaceExhalingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
