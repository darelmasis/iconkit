import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WifiSlashIconLight as WifiSlashIconLightClassic, WifiSlashIconRegular as WifiSlashIconRegularClassic, WifiSlashIconSolid as WifiSlashIconSolidClassic, WifiSlashIconThin as WifiSlashIconThinClassic } from "../static/classic/w.js";
import { WifiSlashIconDefault as WifiSlashIconDefaultDuotone, WifiSlashIconLight as WifiSlashIconLightDuotone, WifiSlashIconRegular as WifiSlashIconRegularDuotone, WifiSlashIconThin as WifiSlashIconThinDuotone } from "../static/duotone/w.js";
import { WifiSlashIconDuoRegular as WifiSlashIconDuoRegularJelly, WifiSlashIconFillRegular as WifiSlashIconFillRegularJelly, WifiSlashIconRegular as WifiSlashIconRegularJelly } from "../static/jelly/w.js";
import { WifiSlashIconDuoSolid as WifiSlashIconDuoSolidNotdog, WifiSlashIconSolid as WifiSlashIconSolidNotdog } from "../static/notdog/w.js";
import { WifiSlashIconRegular as WifiSlashIconRegularPixel } from "../static/pixel/w.js";
import { WifiSlashIconLight as WifiSlashIconLightSharp, WifiSlashIconRegular as WifiSlashIconRegularSharp, WifiSlashIconSolid as WifiSlashIconSolidSharp, WifiSlashIconThin as WifiSlashIconThinSharp } from "../static/sharp/w.js";
import { WifiSlashIconLight as WifiSlashIconLightSharpDuotone, WifiSlashIconRegular as WifiSlashIconRegularSharpDuotone, WifiSlashIconSolid as WifiSlashIconSolidSharpDuotone, WifiSlashIconThin as WifiSlashIconThinSharpDuotone } from "../static/sharp-duotone/w.js";
import { WifiSlashIconDuoSemibold as WifiSlashIconDuoSemiboldUtility, WifiSlashIconFillSemibold as WifiSlashIconFillSemiboldUtility, WifiSlashIconSemibold as WifiSlashIconSemiboldUtility } from "../static/utility/w.js";
import { WifiSlashIconSemibold as WifiSlashIconSemiboldWhiteboard } from "../static/whiteboard/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WifiSlashIconLightClassic,
    "regular": WifiSlashIconRegularClassic,
    "solid": WifiSlashIconSolidClassic,
    "thin": WifiSlashIconThinClassic,
  },
  "duotone": {
    "default": WifiSlashIconDefaultDuotone,
    "light": WifiSlashIconLightDuotone,
    "regular": WifiSlashIconRegularDuotone,
    "thin": WifiSlashIconThinDuotone,
  },
  "jelly": {
    "duo-regular": WifiSlashIconDuoRegularJelly,
    "fill-regular": WifiSlashIconFillRegularJelly,
    "regular": WifiSlashIconRegularJelly,
  },
  "notdog": {
    "duo-solid": WifiSlashIconDuoSolidNotdog,
    "solid": WifiSlashIconSolidNotdog,
  },
  "pixel": {
    "regular": WifiSlashIconRegularPixel,
  },
  "sharp": {
    "light": WifiSlashIconLightSharp,
    "regular": WifiSlashIconRegularSharp,
    "solid": WifiSlashIconSolidSharp,
    "thin": WifiSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": WifiSlashIconLightSharpDuotone,
    "regular": WifiSlashIconRegularSharpDuotone,
    "solid": WifiSlashIconSolidSharpDuotone,
    "thin": WifiSlashIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": WifiSlashIconDuoSemiboldUtility,
    "fill-semibold": WifiSlashIconFillSemiboldUtility,
    "semibold": WifiSlashIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": WifiSlashIconSemiboldWhiteboard,
  },
};

export const WifiSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
