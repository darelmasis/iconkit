import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SignalAlt1IconLight as SignalAlt1IconLightClassic, SignalAlt1IconRegular as SignalAlt1IconRegularClassic, SignalAlt1IconSolid as SignalAlt1IconSolidClassic, SignalAlt1IconThin as SignalAlt1IconThinClassic } from "../static/classic/s.js";
import { SignalAlt1IconDefault as SignalAlt1IconDefaultDuotone, SignalAlt1IconLight as SignalAlt1IconLightDuotone, SignalAlt1IconRegular as SignalAlt1IconRegularDuotone, SignalAlt1IconThin as SignalAlt1IconThinDuotone } from "../static/duotone/s.js";
import { SignalAlt1IconSolid as SignalAlt1IconSolidEtch } from "../static/etch/s.js";
import { SignalAlt1IconDuoRegular as SignalAlt1IconDuoRegularJelly, SignalAlt1IconFillRegular as SignalAlt1IconFillRegularJelly, SignalAlt1IconRegular as SignalAlt1IconRegularJelly } from "../static/jelly/s.js";
import { SignalAlt1IconDuoSolid as SignalAlt1IconDuoSolidNotdog, SignalAlt1IconSolid as SignalAlt1IconSolidNotdog } from "../static/notdog/s.js";
import { SignalAlt1IconRegular as SignalAlt1IconRegularPixel } from "../static/pixel/s.js";
import { SignalAlt1IconLight as SignalAlt1IconLightSharp, SignalAlt1IconRegular as SignalAlt1IconRegularSharp, SignalAlt1IconSolid as SignalAlt1IconSolidSharp, SignalAlt1IconThin as SignalAlt1IconThinSharp } from "../static/sharp/s.js";
import { SignalAlt1IconLight as SignalAlt1IconLightSharpDuotone, SignalAlt1IconRegular as SignalAlt1IconRegularSharpDuotone, SignalAlt1IconSolid as SignalAlt1IconSolidSharpDuotone, SignalAlt1IconThin as SignalAlt1IconThinSharpDuotone } from "../static/sharp-duotone/s.js";
import { SignalAlt1IconDuoRegular as SignalAlt1IconDuoRegularSlab, SignalAlt1IconPressDuoRegular as SignalAlt1IconPressDuoRegularSlab, SignalAlt1IconPressRegular as SignalAlt1IconPressRegularSlab, SignalAlt1IconRegular as SignalAlt1IconRegularSlab } from "../static/slab/s.js";
import { SignalAlt1IconSolid as SignalAlt1IconSolidVellum } from "../static/vellum/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SignalAlt1IconLightClassic,
    "regular": SignalAlt1IconRegularClassic,
    "solid": SignalAlt1IconSolidClassic,
    "thin": SignalAlt1IconThinClassic,
  },
  "duotone": {
    "default": SignalAlt1IconDefaultDuotone,
    "light": SignalAlt1IconLightDuotone,
    "regular": SignalAlt1IconRegularDuotone,
    "thin": SignalAlt1IconThinDuotone,
  },
  "etch": {
    "solid": SignalAlt1IconSolidEtch,
  },
  "jelly": {
    "duo-regular": SignalAlt1IconDuoRegularJelly,
    "fill-regular": SignalAlt1IconFillRegularJelly,
    "regular": SignalAlt1IconRegularJelly,
  },
  "notdog": {
    "duo-solid": SignalAlt1IconDuoSolidNotdog,
    "solid": SignalAlt1IconSolidNotdog,
  },
  "pixel": {
    "regular": SignalAlt1IconRegularPixel,
  },
  "sharp": {
    "light": SignalAlt1IconLightSharp,
    "regular": SignalAlt1IconRegularSharp,
    "solid": SignalAlt1IconSolidSharp,
    "thin": SignalAlt1IconThinSharp,
  },
  "sharp-duotone": {
    "light": SignalAlt1IconLightSharpDuotone,
    "regular": SignalAlt1IconRegularSharpDuotone,
    "solid": SignalAlt1IconSolidSharpDuotone,
    "thin": SignalAlt1IconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": SignalAlt1IconDuoRegularSlab,
    "press-duo-regular": SignalAlt1IconPressDuoRegularSlab,
    "press-regular": SignalAlt1IconPressRegularSlab,
    "regular": SignalAlt1IconRegularSlab,
  },
  "vellum": {
    "solid": SignalAlt1IconSolidVellum,
  },
};

export const SignalAlt1Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
