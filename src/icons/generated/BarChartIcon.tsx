import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BarChartIconRegular as BarChartIconRegularChisel } from "../static/chisel/b.js";
import { BarChartIconLight as BarChartIconLightClassic, BarChartIconRegular as BarChartIconRegularClassic, BarChartIconSolid as BarChartIconSolidClassic, BarChartIconThin as BarChartIconThinClassic } from "../static/classic/b.js";
import { BarChartIconDefault as BarChartIconDefaultDuotone, BarChartIconLight as BarChartIconLightDuotone, BarChartIconRegular as BarChartIconRegularDuotone, BarChartIconThin as BarChartIconThinDuotone } from "../static/duotone/b.js";
import { BarChartIconDuoRegular as BarChartIconDuoRegularJelly, BarChartIconFillRegular as BarChartIconFillRegularJelly, BarChartIconRegular as BarChartIconRegularJelly } from "../static/jelly/b.js";
import { BarChartIconDuoSolid as BarChartIconDuoSolidNotdog, BarChartIconSolid as BarChartIconSolidNotdog } from "../static/notdog/b.js";
import { BarChartIconRegular as BarChartIconRegularPixel } from "../static/pixel/b.js";
import { BarChartIconLight as BarChartIconLightSharp, BarChartIconRegular as BarChartIconRegularSharp, BarChartIconSolid as BarChartIconSolidSharp, BarChartIconThin as BarChartIconThinSharp } from "../static/sharp/b.js";
import { BarChartIconLight as BarChartIconLightSharpDuotone, BarChartIconRegular as BarChartIconRegularSharpDuotone, BarChartIconSolid as BarChartIconSolidSharpDuotone, BarChartIconThin as BarChartIconThinSharpDuotone } from "../static/sharp-duotone/b.js";
import { BarChartIconDuoRegular as BarChartIconDuoRegularSlab, BarChartIconPressDuoRegular as BarChartIconPressDuoRegularSlab, BarChartIconPressRegular as BarChartIconPressRegularSlab, BarChartIconRegular as BarChartIconRegularSlab } from "../static/slab/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": BarChartIconRegularChisel,
  },
  "classic": {
    "light": BarChartIconLightClassic,
    "regular": BarChartIconRegularClassic,
    "solid": BarChartIconSolidClassic,
    "thin": BarChartIconThinClassic,
  },
  "duotone": {
    "default": BarChartIconDefaultDuotone,
    "light": BarChartIconLightDuotone,
    "regular": BarChartIconRegularDuotone,
    "thin": BarChartIconThinDuotone,
  },
  "jelly": {
    "duo-regular": BarChartIconDuoRegularJelly,
    "fill-regular": BarChartIconFillRegularJelly,
    "regular": BarChartIconRegularJelly,
  },
  "notdog": {
    "duo-solid": BarChartIconDuoSolidNotdog,
    "solid": BarChartIconSolidNotdog,
  },
  "pixel": {
    "regular": BarChartIconRegularPixel,
  },
  "sharp": {
    "light": BarChartIconLightSharp,
    "regular": BarChartIconRegularSharp,
    "solid": BarChartIconSolidSharp,
    "thin": BarChartIconThinSharp,
  },
  "sharp-duotone": {
    "light": BarChartIconLightSharpDuotone,
    "regular": BarChartIconRegularSharpDuotone,
    "solid": BarChartIconSolidSharpDuotone,
    "thin": BarChartIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": BarChartIconDuoRegularSlab,
    "press-duo-regular": BarChartIconPressDuoRegularSlab,
    "press-regular": BarChartIconPressRegularSlab,
    "regular": BarChartIconRegularSlab,
  },
};

export const BarChartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
