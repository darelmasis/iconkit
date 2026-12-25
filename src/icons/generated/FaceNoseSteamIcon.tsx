import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceNoseSteamIconLight as FaceNoseSteamIconLightClassic, FaceNoseSteamIconRegular as FaceNoseSteamIconRegularClassic, FaceNoseSteamIconSolid as FaceNoseSteamIconSolidClassic, FaceNoseSteamIconThin as FaceNoseSteamIconThinClassic } from "../static/classic/f.js";
import { FaceNoseSteamIconDefault as FaceNoseSteamIconDefaultDuotone, FaceNoseSteamIconLight as FaceNoseSteamIconLightDuotone, FaceNoseSteamIconRegular as FaceNoseSteamIconRegularDuotone, FaceNoseSteamIconThin as FaceNoseSteamIconThinDuotone } from "../static/duotone/f.js";
import { FaceNoseSteamIconLight as FaceNoseSteamIconLightSharp, FaceNoseSteamIconRegular as FaceNoseSteamIconRegularSharp, FaceNoseSteamIconSolid as FaceNoseSteamIconSolidSharp, FaceNoseSteamIconThin as FaceNoseSteamIconThinSharp } from "../static/sharp/f.js";
import { FaceNoseSteamIconLight as FaceNoseSteamIconLightSharpDuotone, FaceNoseSteamIconRegular as FaceNoseSteamIconRegularSharpDuotone, FaceNoseSteamIconSolid as FaceNoseSteamIconSolidSharpDuotone, FaceNoseSteamIconThin as FaceNoseSteamIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceNoseSteamIconLightClassic,
    "regular": FaceNoseSteamIconRegularClassic,
    "solid": FaceNoseSteamIconSolidClassic,
    "thin": FaceNoseSteamIconThinClassic,
  },
  "duotone": {
    "default": FaceNoseSteamIconDefaultDuotone,
    "light": FaceNoseSteamIconLightDuotone,
    "regular": FaceNoseSteamIconRegularDuotone,
    "thin": FaceNoseSteamIconThinDuotone,
  },
  "sharp": {
    "light": FaceNoseSteamIconLightSharp,
    "regular": FaceNoseSteamIconRegularSharp,
    "solid": FaceNoseSteamIconSolidSharp,
    "thin": FaceNoseSteamIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceNoseSteamIconLightSharpDuotone,
    "regular": FaceNoseSteamIconRegularSharpDuotone,
    "solid": FaceNoseSteamIconSolidSharpDuotone,
    "thin": FaceNoseSteamIconThinSharpDuotone,
  },
};

export const FaceNoseSteamIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
