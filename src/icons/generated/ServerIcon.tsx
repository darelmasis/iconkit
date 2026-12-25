import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ServerIconLight as ServerIconLightClassic, ServerIconRegular as ServerIconRegularClassic, ServerIconSolid as ServerIconSolidClassic, ServerIconThin as ServerIconThinClassic } from "../static/classic/s.js";
import { ServerIconDefault as ServerIconDefaultDuotone, ServerIconLight as ServerIconLightDuotone, ServerIconRegular as ServerIconRegularDuotone, ServerIconThin as ServerIconThinDuotone } from "../static/duotone/s.js";
import { ServerIconLight as ServerIconLightSharp, ServerIconRegular as ServerIconRegularSharp, ServerIconSolid as ServerIconSolidSharp, ServerIconThin as ServerIconThinSharp } from "../static/sharp/s.js";
import { ServerIconLight as ServerIconLightSharpDuotone, ServerIconRegular as ServerIconRegularSharpDuotone, ServerIconSolid as ServerIconSolidSharpDuotone, ServerIconThin as ServerIconThinSharpDuotone } from "../static/sharp-duotone/s.js";
import { ServerIconDuoSemibold as ServerIconDuoSemiboldUtility, ServerIconFillSemibold as ServerIconFillSemiboldUtility, ServerIconSemibold as ServerIconSemiboldUtility } from "../static/utility/s.js";
import { ServerIconSemibold as ServerIconSemiboldWhiteboard } from "../static/whiteboard/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ServerIconLightClassic,
    "regular": ServerIconRegularClassic,
    "solid": ServerIconSolidClassic,
    "thin": ServerIconThinClassic,
  },
  "duotone": {
    "default": ServerIconDefaultDuotone,
    "light": ServerIconLightDuotone,
    "regular": ServerIconRegularDuotone,
    "thin": ServerIconThinDuotone,
  },
  "sharp": {
    "light": ServerIconLightSharp,
    "regular": ServerIconRegularSharp,
    "solid": ServerIconSolidSharp,
    "thin": ServerIconThinSharp,
  },
  "sharp-duotone": {
    "light": ServerIconLightSharpDuotone,
    "regular": ServerIconRegularSharpDuotone,
    "solid": ServerIconSolidSharpDuotone,
    "thin": ServerIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": ServerIconDuoSemiboldUtility,
    "fill-semibold": ServerIconFillSemiboldUtility,
    "semibold": ServerIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": ServerIconSemiboldWhiteboard,
  },
};

export const ServerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
