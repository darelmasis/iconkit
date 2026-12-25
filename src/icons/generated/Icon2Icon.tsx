import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Icon2IconLight as Icon2IconLightClassic, Icon2IconRegular as Icon2IconRegularClassic, Icon2IconSolid as Icon2IconSolidClassic, Icon2IconThin as Icon2IconThinClassic } from "../static/classic/symbols.js";
import { Icon2IconLight as Icon2IconLightDuotone, Icon2IconRegular as Icon2IconRegularDuotone, Icon2IconThin as Icon2IconThinDuotone } from "../static/duotone/symbols.js";
import { Icon2IconLight as Icon2IconLightSharp, Icon2IconRegular as Icon2IconRegularSharp, Icon2IconSolid as Icon2IconSolidSharp, Icon2IconThin as Icon2IconThinSharp } from "../static/sharp/symbols.js";
import { Icon2IconLight as Icon2IconLightSharpDuotone, Icon2IconRegular as Icon2IconRegularSharpDuotone, Icon2IconThin as Icon2IconThinSharpDuotone } from "../static/sharp-duotone/symbols.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Icon2IconLightClassic,
    "regular": Icon2IconRegularClassic,
    "solid": Icon2IconSolidClassic,
    "thin": Icon2IconThinClassic,
  },
  "duotone": {
    "light": Icon2IconLightDuotone,
    "regular": Icon2IconRegularDuotone,
    "thin": Icon2IconThinDuotone,
  },
  "sharp": {
    "light": Icon2IconLightSharp,
    "regular": Icon2IconRegularSharp,
    "solid": Icon2IconSolidSharp,
    "thin": Icon2IconThinSharp,
  },
  "sharp-duotone": {
    "light": Icon2IconLightSharpDuotone,
    "regular": Icon2IconRegularSharpDuotone,
    "thin": Icon2IconThinSharpDuotone,
  },
};

export const Icon2Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
