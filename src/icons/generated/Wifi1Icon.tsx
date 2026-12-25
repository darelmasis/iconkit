import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Wifi1IconLight as Wifi1IconLightClassic, Wifi1IconRegular as Wifi1IconRegularClassic, Wifi1IconSolid as Wifi1IconSolidClassic, Wifi1IconThin as Wifi1IconThinClassic } from "../static/classic/w.js";
import { Wifi1IconDefault as Wifi1IconDefaultDuotone, Wifi1IconLight as Wifi1IconLightDuotone, Wifi1IconRegular as Wifi1IconRegularDuotone, Wifi1IconThin as Wifi1IconThinDuotone } from "../static/duotone/w.js";
import { Wifi1IconDuoRegular as Wifi1IconDuoRegularJelly, Wifi1IconFillRegular as Wifi1IconFillRegularJelly, Wifi1IconRegular as Wifi1IconRegularJelly } from "../static/jelly/w.js";
import { Wifi1IconLight as Wifi1IconLightSharp, Wifi1IconRegular as Wifi1IconRegularSharp, Wifi1IconSolid as Wifi1IconSolidSharp, Wifi1IconThin as Wifi1IconThinSharp } from "../static/sharp/w.js";
import { Wifi1IconLight as Wifi1IconLightSharpDuotone, Wifi1IconRegular as Wifi1IconRegularSharpDuotone, Wifi1IconSolid as Wifi1IconSolidSharpDuotone, Wifi1IconThin as Wifi1IconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Wifi1IconLightClassic,
    "regular": Wifi1IconRegularClassic,
    "solid": Wifi1IconSolidClassic,
    "thin": Wifi1IconThinClassic,
  },
  "duotone": {
    "default": Wifi1IconDefaultDuotone,
    "light": Wifi1IconLightDuotone,
    "regular": Wifi1IconRegularDuotone,
    "thin": Wifi1IconThinDuotone,
  },
  "jelly": {
    "duo-regular": Wifi1IconDuoRegularJelly,
    "fill-regular": Wifi1IconFillRegularJelly,
    "regular": Wifi1IconRegularJelly,
  },
  "sharp": {
    "light": Wifi1IconLightSharp,
    "regular": Wifi1IconRegularSharp,
    "solid": Wifi1IconSolidSharp,
    "thin": Wifi1IconThinSharp,
  },
  "sharp-duotone": {
    "light": Wifi1IconLightSharpDuotone,
    "regular": Wifi1IconRegularSharpDuotone,
    "solid": Wifi1IconSolidSharpDuotone,
    "thin": Wifi1IconThinSharpDuotone,
  },
};

export const Wifi1Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
