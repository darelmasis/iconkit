import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Hourglass1IconLight as Hourglass1IconLightClassic, Hourglass1IconRegular as Hourglass1IconRegularClassic, Hourglass1IconSolid as Hourglass1IconSolidClassic, Hourglass1IconThin as Hourglass1IconThinClassic } from "../static/classic/h.js";
import { Hourglass1IconDefault as Hourglass1IconDefaultDuotone, Hourglass1IconLight as Hourglass1IconLightDuotone, Hourglass1IconRegular as Hourglass1IconRegularDuotone, Hourglass1IconThin as Hourglass1IconThinDuotone } from "../static/duotone/h.js";
import { Hourglass1IconLight as Hourglass1IconLightSharp, Hourglass1IconRegular as Hourglass1IconRegularSharp, Hourglass1IconSolid as Hourglass1IconSolidSharp, Hourglass1IconThin as Hourglass1IconThinSharp } from "../static/sharp/h.js";
import { Hourglass1IconLight as Hourglass1IconLightSharpDuotone, Hourglass1IconRegular as Hourglass1IconRegularSharpDuotone, Hourglass1IconSolid as Hourglass1IconSolidSharpDuotone, Hourglass1IconThin as Hourglass1IconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Hourglass1IconLightClassic,
    "regular": Hourglass1IconRegularClassic,
    "solid": Hourglass1IconSolidClassic,
    "thin": Hourglass1IconThinClassic,
  },
  "duotone": {
    "default": Hourglass1IconDefaultDuotone,
    "light": Hourglass1IconLightDuotone,
    "regular": Hourglass1IconRegularDuotone,
    "thin": Hourglass1IconThinDuotone,
  },
  "sharp": {
    "light": Hourglass1IconLightSharp,
    "regular": Hourglass1IconRegularSharp,
    "solid": Hourglass1IconSolidSharp,
    "thin": Hourglass1IconThinSharp,
  },
  "sharp-duotone": {
    "light": Hourglass1IconLightSharpDuotone,
    "regular": Hourglass1IconRegularSharpDuotone,
    "solid": Hourglass1IconSolidSharpDuotone,
    "thin": Hourglass1IconThinSharpDuotone,
  },
};

export const Hourglass1Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
