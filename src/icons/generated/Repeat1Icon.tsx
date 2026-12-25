import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Repeat1IconLight as Repeat1IconLightClassic, Repeat1IconRegular as Repeat1IconRegularClassic, Repeat1IconSolid as Repeat1IconSolidClassic, Repeat1IconThin as Repeat1IconThinClassic } from "../static/classic/r.js";
import { Repeat1IconDefault as Repeat1IconDefaultDuotone, Repeat1IconLight as Repeat1IconLightDuotone, Repeat1IconRegular as Repeat1IconRegularDuotone, Repeat1IconThin as Repeat1IconThinDuotone } from "../static/duotone/r.js";
import { Repeat1IconLight as Repeat1IconLightSharp, Repeat1IconRegular as Repeat1IconRegularSharp, Repeat1IconSolid as Repeat1IconSolidSharp, Repeat1IconThin as Repeat1IconThinSharp } from "../static/sharp/r.js";
import { Repeat1IconLight as Repeat1IconLightSharpDuotone, Repeat1IconRegular as Repeat1IconRegularSharpDuotone, Repeat1IconSolid as Repeat1IconSolidSharpDuotone, Repeat1IconThin as Repeat1IconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Repeat1IconLightClassic,
    "regular": Repeat1IconRegularClassic,
    "solid": Repeat1IconSolidClassic,
    "thin": Repeat1IconThinClassic,
  },
  "duotone": {
    "default": Repeat1IconDefaultDuotone,
    "light": Repeat1IconLightDuotone,
    "regular": Repeat1IconRegularDuotone,
    "thin": Repeat1IconThinDuotone,
  },
  "sharp": {
    "light": Repeat1IconLightSharp,
    "regular": Repeat1IconRegularSharp,
    "solid": Repeat1IconSolidSharp,
    "thin": Repeat1IconThinSharp,
  },
  "sharp-duotone": {
    "light": Repeat1IconLightSharpDuotone,
    "regular": Repeat1IconRegularSharpDuotone,
    "solid": Repeat1IconSolidSharpDuotone,
    "thin": Repeat1IconThinSharpDuotone,
  },
};

export const Repeat1Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
