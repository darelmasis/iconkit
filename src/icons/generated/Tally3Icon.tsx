import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Tally3IconLight as Tally3IconLightClassic, Tally3IconRegular as Tally3IconRegularClassic, Tally3IconSolid as Tally3IconSolidClassic, Tally3IconThin as Tally3IconThinClassic } from "../static/classic/t.js";
import { Tally3IconDefault as Tally3IconDefaultDuotone, Tally3IconLight as Tally3IconLightDuotone, Tally3IconRegular as Tally3IconRegularDuotone, Tally3IconThin as Tally3IconThinDuotone } from "../static/duotone/t.js";
import { Tally3IconLight as Tally3IconLightSharp, Tally3IconRegular as Tally3IconRegularSharp, Tally3IconSolid as Tally3IconSolidSharp, Tally3IconThin as Tally3IconThinSharp } from "../static/sharp/t.js";
import { Tally3IconLight as Tally3IconLightSharpDuotone, Tally3IconRegular as Tally3IconRegularSharpDuotone, Tally3IconSolid as Tally3IconSolidSharpDuotone, Tally3IconThin as Tally3IconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Tally3IconLightClassic,
    "regular": Tally3IconRegularClassic,
    "solid": Tally3IconSolidClassic,
    "thin": Tally3IconThinClassic,
  },
  "duotone": {
    "default": Tally3IconDefaultDuotone,
    "light": Tally3IconLightDuotone,
    "regular": Tally3IconRegularDuotone,
    "thin": Tally3IconThinDuotone,
  },
  "sharp": {
    "light": Tally3IconLightSharp,
    "regular": Tally3IconRegularSharp,
    "solid": Tally3IconSolidSharp,
    "thin": Tally3IconThinSharp,
  },
  "sharp-duotone": {
    "light": Tally3IconLightSharpDuotone,
    "regular": Tally3IconRegularSharpDuotone,
    "solid": Tally3IconSolidSharpDuotone,
    "thin": Tally3IconThinSharpDuotone,
  },
};

export const Tally3Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
