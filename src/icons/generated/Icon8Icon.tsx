import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Icon8IconLight as Icon8IconLightClassic, Icon8IconRegular as Icon8IconRegularClassic, Icon8IconSolid as Icon8IconSolidClassic, Icon8IconThin as Icon8IconThinClassic } from "../static/classic/symbols.js";
import { Icon8IconLight as Icon8IconLightDuotone, Icon8IconRegular as Icon8IconRegularDuotone, Icon8IconThin as Icon8IconThinDuotone } from "../static/duotone/symbols.js";
import { Icon8IconLight as Icon8IconLightSharp, Icon8IconRegular as Icon8IconRegularSharp, Icon8IconSolid as Icon8IconSolidSharp, Icon8IconThin as Icon8IconThinSharp } from "../static/sharp/symbols.js";
import { Icon8IconLight as Icon8IconLightSharpDuotone, Icon8IconRegular as Icon8IconRegularSharpDuotone, Icon8IconThin as Icon8IconThinSharpDuotone } from "../static/sharp-duotone/symbols.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Icon8IconLightClassic,
    "regular": Icon8IconRegularClassic,
    "solid": Icon8IconSolidClassic,
    "thin": Icon8IconThinClassic,
  },
  "duotone": {
    "light": Icon8IconLightDuotone,
    "regular": Icon8IconRegularDuotone,
    "thin": Icon8IconThinDuotone,
  },
  "sharp": {
    "light": Icon8IconLightSharp,
    "regular": Icon8IconRegularSharp,
    "solid": Icon8IconSolidSharp,
    "thin": Icon8IconThinSharp,
  },
  "sharp-duotone": {
    "light": Icon8IconLightSharpDuotone,
    "regular": Icon8IconRegularSharpDuotone,
    "thin": Icon8IconThinSharpDuotone,
  },
};

export const Icon8Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
