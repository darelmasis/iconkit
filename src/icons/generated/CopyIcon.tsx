import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CopyIconLight as CopyIconLightClassic, CopyIconRegular as CopyIconRegularClassic, CopyIconSolid as CopyIconSolidClassic, CopyIconThin as CopyIconThinClassic } from "../static/classic/c.js";
import { CopyIconDefault as CopyIconDefaultDuotone, CopyIconLight as CopyIconLightDuotone, CopyIconRegular as CopyIconRegularDuotone, CopyIconThin as CopyIconThinDuotone } from "../static/duotone/c.js";
import { CopyIconLight as CopyIconLightSharp, CopyIconRegular as CopyIconRegularSharp, CopyIconSolid as CopyIconSolidSharp, CopyIconThin as CopyIconThinSharp } from "../static/sharp/c.js";
import { CopyIconLight as CopyIconLightSharpDuotone, CopyIconRegular as CopyIconRegularSharpDuotone, CopyIconSolid as CopyIconSolidSharpDuotone, CopyIconThin as CopyIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CopyIconDuoRegular as CopyIconDuoRegularSlab, CopyIconPressDuoRegular as CopyIconPressDuoRegularSlab, CopyIconPressRegular as CopyIconPressRegularSlab, CopyIconRegular as CopyIconRegularSlab } from "../static/slab/c.js";
import { CopyIconDuoSemibold as CopyIconDuoSemiboldUtility, CopyIconFillSemibold as CopyIconFillSemiboldUtility, CopyIconSemibold as CopyIconSemiboldUtility } from "../static/utility/c.js";
import { CopyIconSemibold as CopyIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CopyIconLightClassic,
    "regular": CopyIconRegularClassic,
    "solid": CopyIconSolidClassic,
    "thin": CopyIconThinClassic,
  },
  "duotone": {
    "default": CopyIconDefaultDuotone,
    "light": CopyIconLightDuotone,
    "regular": CopyIconRegularDuotone,
    "thin": CopyIconThinDuotone,
  },
  "sharp": {
    "light": CopyIconLightSharp,
    "regular": CopyIconRegularSharp,
    "solid": CopyIconSolidSharp,
    "thin": CopyIconThinSharp,
  },
  "sharp-duotone": {
    "light": CopyIconLightSharpDuotone,
    "regular": CopyIconRegularSharpDuotone,
    "solid": CopyIconSolidSharpDuotone,
    "thin": CopyIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": CopyIconDuoRegularSlab,
    "press-duo-regular": CopyIconPressDuoRegularSlab,
    "press-regular": CopyIconPressRegularSlab,
    "regular": CopyIconRegularSlab,
  },
  "utility": {
    "duo-semibold": CopyIconDuoSemiboldUtility,
    "fill-semibold": CopyIconFillSemiboldUtility,
    "semibold": CopyIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": CopyIconSemiboldWhiteboard,
  },
};

export const CopyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
