import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FacePartyIconLight as FacePartyIconLightClassic, FacePartyIconRegular as FacePartyIconRegularClassic, FacePartyIconSolid as FacePartyIconSolidClassic, FacePartyIconThin as FacePartyIconThinClassic } from "../static/classic/f.js";
import { FacePartyIconDefault as FacePartyIconDefaultDuotone, FacePartyIconLight as FacePartyIconLightDuotone, FacePartyIconRegular as FacePartyIconRegularDuotone, FacePartyIconThin as FacePartyIconThinDuotone } from "../static/duotone/f.js";
import { FacePartyIconLight as FacePartyIconLightSharp, FacePartyIconRegular as FacePartyIconRegularSharp, FacePartyIconSolid as FacePartyIconSolidSharp, FacePartyIconThin as FacePartyIconThinSharp } from "../static/sharp/f.js";
import { FacePartyIconLight as FacePartyIconLightSharpDuotone, FacePartyIconRegular as FacePartyIconRegularSharpDuotone, FacePartyIconSolid as FacePartyIconSolidSharpDuotone, FacePartyIconThin as FacePartyIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FacePartyIconLightClassic,
    "regular": FacePartyIconRegularClassic,
    "solid": FacePartyIconSolidClassic,
    "thin": FacePartyIconThinClassic,
  },
  "duotone": {
    "default": FacePartyIconDefaultDuotone,
    "light": FacePartyIconLightDuotone,
    "regular": FacePartyIconRegularDuotone,
    "thin": FacePartyIconThinDuotone,
  },
  "sharp": {
    "light": FacePartyIconLightSharp,
    "regular": FacePartyIconRegularSharp,
    "solid": FacePartyIconSolidSharp,
    "thin": FacePartyIconThinSharp,
  },
  "sharp-duotone": {
    "light": FacePartyIconLightSharpDuotone,
    "regular": FacePartyIconRegularSharpDuotone,
    "solid": FacePartyIconSolidSharpDuotone,
    "thin": FacePartyIconThinSharpDuotone,
  },
};

export const FacePartyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
