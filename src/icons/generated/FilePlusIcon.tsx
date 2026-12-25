import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FilePlusIconLight as FilePlusIconLightClassic, FilePlusIconRegular as FilePlusIconRegularClassic, FilePlusIconSolid as FilePlusIconSolidClassic, FilePlusIconThin as FilePlusIconThinClassic } from "../static/classic/f.js";
import { FilePlusIconDefault as FilePlusIconDefaultDuotone, FilePlusIconLight as FilePlusIconLightDuotone, FilePlusIconRegular as FilePlusIconRegularDuotone, FilePlusIconThin as FilePlusIconThinDuotone } from "../static/duotone/f.js";
import { FilePlusIconLight as FilePlusIconLightSharp, FilePlusIconRegular as FilePlusIconRegularSharp, FilePlusIconSolid as FilePlusIconSolidSharp, FilePlusIconThin as FilePlusIconThinSharp } from "../static/sharp/f.js";
import { FilePlusIconLight as FilePlusIconLightSharpDuotone, FilePlusIconRegular as FilePlusIconRegularSharpDuotone, FilePlusIconSolid as FilePlusIconSolidSharpDuotone, FilePlusIconThin as FilePlusIconThinSharpDuotone } from "../static/sharp-duotone/f.js";
import { FilePlusIconDuoSemibold as FilePlusIconDuoSemiboldUtility, FilePlusIconFillSemibold as FilePlusIconFillSemiboldUtility, FilePlusIconSemibold as FilePlusIconSemiboldUtility } from "../static/utility/f.js";
import { FilePlusIconSemibold as FilePlusIconSemiboldWhiteboard } from "../static/whiteboard/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FilePlusIconLightClassic,
    "regular": FilePlusIconRegularClassic,
    "solid": FilePlusIconSolidClassic,
    "thin": FilePlusIconThinClassic,
  },
  "duotone": {
    "default": FilePlusIconDefaultDuotone,
    "light": FilePlusIconLightDuotone,
    "regular": FilePlusIconRegularDuotone,
    "thin": FilePlusIconThinDuotone,
  },
  "sharp": {
    "light": FilePlusIconLightSharp,
    "regular": FilePlusIconRegularSharp,
    "solid": FilePlusIconSolidSharp,
    "thin": FilePlusIconThinSharp,
  },
  "sharp-duotone": {
    "light": FilePlusIconLightSharpDuotone,
    "regular": FilePlusIconRegularSharpDuotone,
    "solid": FilePlusIconSolidSharpDuotone,
    "thin": FilePlusIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": FilePlusIconDuoSemiboldUtility,
    "fill-semibold": FilePlusIconFillSemiboldUtility,
    "semibold": FilePlusIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": FilePlusIconSemiboldWhiteboard,
  },
};

export const FilePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
