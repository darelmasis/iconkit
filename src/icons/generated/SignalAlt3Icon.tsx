import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SignalAlt3IconLight as SignalAlt3IconLightClassic, SignalAlt3IconRegular as SignalAlt3IconRegularClassic, SignalAlt3IconSolid as SignalAlt3IconSolidClassic, SignalAlt3IconThin as SignalAlt3IconThinClassic } from "../static/classic/s.js";
import { SignalAlt3IconDefault as SignalAlt3IconDefaultDuotone, SignalAlt3IconLight as SignalAlt3IconLightDuotone, SignalAlt3IconRegular as SignalAlt3IconRegularDuotone, SignalAlt3IconThin as SignalAlt3IconThinDuotone } from "../static/duotone/s.js";
import { SignalAlt3IconSolid as SignalAlt3IconSolidEtch } from "../static/etch/s.js";
import { SignalAlt3IconDuoRegular as SignalAlt3IconDuoRegularJelly, SignalAlt3IconFillRegular as SignalAlt3IconFillRegularJelly, SignalAlt3IconRegular as SignalAlt3IconRegularJelly } from "../static/jelly/s.js";
import { SignalAlt3IconDuoSolid as SignalAlt3IconDuoSolidNotdog, SignalAlt3IconSolid as SignalAlt3IconSolidNotdog } from "../static/notdog/s.js";
import { SignalAlt3IconRegular as SignalAlt3IconRegularPixel } from "../static/pixel/s.js";
import { SignalAlt3IconLight as SignalAlt3IconLightSharp, SignalAlt3IconRegular as SignalAlt3IconRegularSharp, SignalAlt3IconSolid as SignalAlt3IconSolidSharp, SignalAlt3IconThin as SignalAlt3IconThinSharp } from "../static/sharp/s.js";
import { SignalAlt3IconLight as SignalAlt3IconLightSharpDuotone, SignalAlt3IconRegular as SignalAlt3IconRegularSharpDuotone, SignalAlt3IconSolid as SignalAlt3IconSolidSharpDuotone, SignalAlt3IconThin as SignalAlt3IconThinSharpDuotone } from "../static/sharp-duotone/s.js";
import { SignalAlt3IconDuoRegular as SignalAlt3IconDuoRegularSlab, SignalAlt3IconPressDuoRegular as SignalAlt3IconPressDuoRegularSlab, SignalAlt3IconPressRegular as SignalAlt3IconPressRegularSlab, SignalAlt3IconRegular as SignalAlt3IconRegularSlab } from "../static/slab/s.js";
import { SignalAlt3IconSolid as SignalAlt3IconSolidVellum } from "../static/vellum/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SignalAlt3IconLightClassic,
    "regular": SignalAlt3IconRegularClassic,
    "solid": SignalAlt3IconSolidClassic,
    "thin": SignalAlt3IconThinClassic,
  },
  "duotone": {
    "default": SignalAlt3IconDefaultDuotone,
    "light": SignalAlt3IconLightDuotone,
    "regular": SignalAlt3IconRegularDuotone,
    "thin": SignalAlt3IconThinDuotone,
  },
  "etch": {
    "solid": SignalAlt3IconSolidEtch,
  },
  "jelly": {
    "duo-regular": SignalAlt3IconDuoRegularJelly,
    "fill-regular": SignalAlt3IconFillRegularJelly,
    "regular": SignalAlt3IconRegularJelly,
  },
  "notdog": {
    "duo-solid": SignalAlt3IconDuoSolidNotdog,
    "solid": SignalAlt3IconSolidNotdog,
  },
  "pixel": {
    "regular": SignalAlt3IconRegularPixel,
  },
  "sharp": {
    "light": SignalAlt3IconLightSharp,
    "regular": SignalAlt3IconRegularSharp,
    "solid": SignalAlt3IconSolidSharp,
    "thin": SignalAlt3IconThinSharp,
  },
  "sharp-duotone": {
    "light": SignalAlt3IconLightSharpDuotone,
    "regular": SignalAlt3IconRegularSharpDuotone,
    "solid": SignalAlt3IconSolidSharpDuotone,
    "thin": SignalAlt3IconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": SignalAlt3IconDuoRegularSlab,
    "press-duo-regular": SignalAlt3IconPressDuoRegularSlab,
    "press-regular": SignalAlt3IconPressRegularSlab,
    "regular": SignalAlt3IconRegularSlab,
  },
  "vellum": {
    "solid": SignalAlt3IconSolidVellum,
  },
};

export const SignalAlt3Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
