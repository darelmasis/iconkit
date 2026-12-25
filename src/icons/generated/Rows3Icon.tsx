import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Rows3IconLight as Rows3IconLightClassic, Rows3IconRegular as Rows3IconRegularClassic, Rows3IconSolid as Rows3IconSolidClassic, Rows3IconThin as Rows3IconThinClassic } from "../static/classic/r.js";
import { Rows3IconDefault as Rows3IconDefaultDuotone, Rows3IconLight as Rows3IconLightDuotone, Rows3IconRegular as Rows3IconRegularDuotone, Rows3IconThin as Rows3IconThinDuotone } from "../static/duotone/r.js";
import { Rows3IconLight as Rows3IconLightSharp, Rows3IconRegular as Rows3IconRegularSharp, Rows3IconSolid as Rows3IconSolidSharp, Rows3IconThin as Rows3IconThinSharp } from "../static/sharp/r.js";
import { Rows3IconLight as Rows3IconLightSharpDuotone, Rows3IconRegular as Rows3IconRegularSharpDuotone, Rows3IconSolid as Rows3IconSolidSharpDuotone, Rows3IconThin as Rows3IconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Rows3IconLightClassic,
    "regular": Rows3IconRegularClassic,
    "solid": Rows3IconSolidClassic,
    "thin": Rows3IconThinClassic,
  },
  "duotone": {
    "default": Rows3IconDefaultDuotone,
    "light": Rows3IconLightDuotone,
    "regular": Rows3IconRegularDuotone,
    "thin": Rows3IconThinDuotone,
  },
  "sharp": {
    "light": Rows3IconLightSharp,
    "regular": Rows3IconRegularSharp,
    "solid": Rows3IconSolidSharp,
    "thin": Rows3IconThinSharp,
  },
  "sharp-duotone": {
    "light": Rows3IconLightSharpDuotone,
    "regular": Rows3IconRegularSharpDuotone,
    "solid": Rows3IconSolidSharpDuotone,
    "thin": Rows3IconThinSharpDuotone,
  },
};

export const Rows3Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
