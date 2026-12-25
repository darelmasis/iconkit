import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BellSlashIconLight as BellSlashIconLightClassic, BellSlashIconRegular as BellSlashIconRegularClassic, BellSlashIconSolid as BellSlashIconSolidClassic, BellSlashIconThin as BellSlashIconThinClassic } from "../static/classic/b.js";
import { BellSlashIconDefault as BellSlashIconDefaultDuotone, BellSlashIconLight as BellSlashIconLightDuotone, BellSlashIconRegular as BellSlashIconRegularDuotone, BellSlashIconThin as BellSlashIconThinDuotone } from "../static/duotone/b.js";
import { BellSlashIconSolid as BellSlashIconSolidEtch } from "../static/etch/b.js";
import { BellSlashIconRegular as BellSlashIconRegularPixel } from "../static/pixel/b.js";
import { BellSlashIconLight as BellSlashIconLightSharp, BellSlashIconRegular as BellSlashIconRegularSharp, BellSlashIconSolid as BellSlashIconSolidSharp, BellSlashIconThin as BellSlashIconThinSharp } from "../static/sharp/b.js";
import { BellSlashIconLight as BellSlashIconLightSharpDuotone, BellSlashIconRegular as BellSlashIconRegularSharpDuotone, BellSlashIconSolid as BellSlashIconSolidSharpDuotone, BellSlashIconThin as BellSlashIconThinSharpDuotone } from "../static/sharp-duotone/b.js";
import { BellSlashIconDuoSemibold as BellSlashIconDuoSemiboldUtility, BellSlashIconFillSemibold as BellSlashIconFillSemiboldUtility, BellSlashIconSemibold as BellSlashIconSemiboldUtility } from "../static/utility/b.js";
import { BellSlashIconSemibold as BellSlashIconSemiboldWhiteboard } from "../static/whiteboard/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BellSlashIconLightClassic,
    "regular": BellSlashIconRegularClassic,
    "solid": BellSlashIconSolidClassic,
    "thin": BellSlashIconThinClassic,
  },
  "duotone": {
    "default": BellSlashIconDefaultDuotone,
    "light": BellSlashIconLightDuotone,
    "regular": BellSlashIconRegularDuotone,
    "thin": BellSlashIconThinDuotone,
  },
  "etch": {
    "solid": BellSlashIconSolidEtch,
  },
  "pixel": {
    "regular": BellSlashIconRegularPixel,
  },
  "sharp": {
    "light": BellSlashIconLightSharp,
    "regular": BellSlashIconRegularSharp,
    "solid": BellSlashIconSolidSharp,
    "thin": BellSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": BellSlashIconLightSharpDuotone,
    "regular": BellSlashIconRegularSharpDuotone,
    "solid": BellSlashIconSolidSharpDuotone,
    "thin": BellSlashIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": BellSlashIconDuoSemiboldUtility,
    "fill-semibold": BellSlashIconFillSemiboldUtility,
    "semibold": BellSlashIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": BellSlashIconSemiboldWhiteboard,
  },
};

export const BellSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
