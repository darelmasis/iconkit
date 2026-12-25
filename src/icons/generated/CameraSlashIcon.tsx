import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CameraSlashIconLight as CameraSlashIconLightClassic, CameraSlashIconRegular as CameraSlashIconRegularClassic, CameraSlashIconSolid as CameraSlashIconSolidClassic, CameraSlashIconThin as CameraSlashIconThinClassic } from "../static/classic/c.js";
import { CameraSlashIconDefault as CameraSlashIconDefaultDuotone, CameraSlashIconLight as CameraSlashIconLightDuotone, CameraSlashIconRegular as CameraSlashIconRegularDuotone, CameraSlashIconThin as CameraSlashIconThinDuotone } from "../static/duotone/c.js";
import { CameraSlashIconSolid as CameraSlashIconSolidEtch } from "../static/etch/c.js";
import { CameraSlashIconDuoRegular as CameraSlashIconDuoRegularJelly, CameraSlashIconFillRegular as CameraSlashIconFillRegularJelly, CameraSlashIconRegular as CameraSlashIconRegularJelly } from "../static/jelly/c.js";
import { CameraSlashIconRegular as CameraSlashIconRegularPixel } from "../static/pixel/c.js";
import { CameraSlashIconLight as CameraSlashIconLightSharp, CameraSlashIconRegular as CameraSlashIconRegularSharp, CameraSlashIconSolid as CameraSlashIconSolidSharp, CameraSlashIconThin as CameraSlashIconThinSharp } from "../static/sharp/c.js";
import { CameraSlashIconLight as CameraSlashIconLightSharpDuotone, CameraSlashIconRegular as CameraSlashIconRegularSharpDuotone, CameraSlashIconSolid as CameraSlashIconSolidSharpDuotone, CameraSlashIconThin as CameraSlashIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CameraSlashIconDuoSemibold as CameraSlashIconDuoSemiboldUtility, CameraSlashIconFillSemibold as CameraSlashIconFillSemiboldUtility, CameraSlashIconSemibold as CameraSlashIconSemiboldUtility } from "../static/utility/c.js";
import { CameraSlashIconSemibold as CameraSlashIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CameraSlashIconLightClassic,
    "regular": CameraSlashIconRegularClassic,
    "solid": CameraSlashIconSolidClassic,
    "thin": CameraSlashIconThinClassic,
  },
  "duotone": {
    "default": CameraSlashIconDefaultDuotone,
    "light": CameraSlashIconLightDuotone,
    "regular": CameraSlashIconRegularDuotone,
    "thin": CameraSlashIconThinDuotone,
  },
  "etch": {
    "solid": CameraSlashIconSolidEtch,
  },
  "jelly": {
    "duo-regular": CameraSlashIconDuoRegularJelly,
    "fill-regular": CameraSlashIconFillRegularJelly,
    "regular": CameraSlashIconRegularJelly,
  },
  "pixel": {
    "regular": CameraSlashIconRegularPixel,
  },
  "sharp": {
    "light": CameraSlashIconLightSharp,
    "regular": CameraSlashIconRegularSharp,
    "solid": CameraSlashIconSolidSharp,
    "thin": CameraSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": CameraSlashIconLightSharpDuotone,
    "regular": CameraSlashIconRegularSharpDuotone,
    "solid": CameraSlashIconSolidSharpDuotone,
    "thin": CameraSlashIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": CameraSlashIconDuoSemiboldUtility,
    "fill-semibold": CameraSlashIconFillSemiboldUtility,
    "semibold": CameraSlashIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": CameraSlashIconSemiboldWhiteboard,
  },
};

export const CameraSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
