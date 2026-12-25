import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Battery0IconLight as Battery0IconLightClassic, Battery0IconRegular as Battery0IconRegularClassic, Battery0IconSolid as Battery0IconSolidClassic, Battery0IconThin as Battery0IconThinClassic } from "../static/classic/b.js";
import { Battery0IconLight as Battery0IconLightDuotone, Battery0IconRegular as Battery0IconRegularDuotone, Battery0IconThin as Battery0IconThinDuotone } from "../static/duotone/b.js";
import { Battery0IconSolid as Battery0IconSolidEtch } from "../static/etch/b.js";
import { Battery0IconDuoRegular as Battery0IconDuoRegularJelly, Battery0IconFillRegular as Battery0IconFillRegularJelly, Battery0IconRegular as Battery0IconRegularJelly } from "../static/jelly/b.js";
import { Battery0IconSolid as Battery0IconSolidMosaic } from "../static/mosaic/b.js";
import { Battery0IconDuoSolid as Battery0IconDuoSolidNotdog, Battery0IconSolid as Battery0IconSolidNotdog } from "../static/notdog/b.js";
import { Battery0IconRegular as Battery0IconRegularPixel } from "../static/pixel/b.js";
import { Battery0IconLight as Battery0IconLightSharp, Battery0IconRegular as Battery0IconRegularSharp, Battery0IconSolid as Battery0IconSolidSharp, Battery0IconThin as Battery0IconThinSharp } from "../static/sharp/b.js";
import { Battery0IconLight as Battery0IconLightSharpDuotone, Battery0IconRegular as Battery0IconRegularSharpDuotone, Battery0IconThin as Battery0IconThinSharpDuotone } from "../static/sharp-duotone/b.js";
import { Battery0IconDuoRegular as Battery0IconDuoRegularSlab, Battery0IconPressDuoRegular as Battery0IconPressDuoRegularSlab, Battery0IconPressRegular as Battery0IconPressRegularSlab, Battery0IconRegular as Battery0IconRegularSlab } from "../static/slab/b.js";
import { Battery0IconDuoSemibold as Battery0IconDuoSemiboldUtility, Battery0IconFillSemibold as Battery0IconFillSemiboldUtility, Battery0IconSemibold as Battery0IconSemiboldUtility } from "../static/utility/b.js";
import { Battery0IconSemibold as Battery0IconSemiboldWhiteboard } from "../static/whiteboard/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Battery0IconLightClassic,
    "regular": Battery0IconRegularClassic,
    "solid": Battery0IconSolidClassic,
    "thin": Battery0IconThinClassic,
  },
  "duotone": {
    "light": Battery0IconLightDuotone,
    "regular": Battery0IconRegularDuotone,
    "thin": Battery0IconThinDuotone,
  },
  "etch": {
    "solid": Battery0IconSolidEtch,
  },
  "jelly": {
    "duo-regular": Battery0IconDuoRegularJelly,
    "fill-regular": Battery0IconFillRegularJelly,
    "regular": Battery0IconRegularJelly,
  },
  "mosaic": {
    "solid": Battery0IconSolidMosaic,
  },
  "notdog": {
    "duo-solid": Battery0IconDuoSolidNotdog,
    "solid": Battery0IconSolidNotdog,
  },
  "pixel": {
    "regular": Battery0IconRegularPixel,
  },
  "sharp": {
    "light": Battery0IconLightSharp,
    "regular": Battery0IconRegularSharp,
    "solid": Battery0IconSolidSharp,
    "thin": Battery0IconThinSharp,
  },
  "sharp-duotone": {
    "light": Battery0IconLightSharpDuotone,
    "regular": Battery0IconRegularSharpDuotone,
    "thin": Battery0IconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": Battery0IconDuoRegularSlab,
    "press-duo-regular": Battery0IconPressDuoRegularSlab,
    "press-regular": Battery0IconPressRegularSlab,
    "regular": Battery0IconRegularSlab,
  },
  "utility": {
    "duo-semibold": Battery0IconDuoSemiboldUtility,
    "fill-semibold": Battery0IconFillSemiboldUtility,
    "semibold": Battery0IconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": Battery0IconSemiboldWhiteboard,
  },
};

export const Battery0Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
