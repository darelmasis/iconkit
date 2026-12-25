import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Icon100IconLight as Icon100IconLightClassic, Icon100IconRegular as Icon100IconRegularClassic, Icon100IconSolid as Icon100IconSolidClassic, Icon100IconThin as Icon100IconThinClassic } from "../static/classic/symbols.js";
import { Icon100IconDefault as Icon100IconDefaultDuotone, Icon100IconLight as Icon100IconLightDuotone, Icon100IconRegular as Icon100IconRegularDuotone, Icon100IconThin as Icon100IconThinDuotone } from "../static/duotone/symbols.js";
import { Icon100IconLight as Icon100IconLightSharp, Icon100IconRegular as Icon100IconRegularSharp, Icon100IconSolid as Icon100IconSolidSharp, Icon100IconThin as Icon100IconThinSharp } from "../static/sharp/symbols.js";
import { Icon100IconLight as Icon100IconLightSharpDuotone, Icon100IconRegular as Icon100IconRegularSharpDuotone, Icon100IconSolid as Icon100IconSolidSharpDuotone, Icon100IconThin as Icon100IconThinSharpDuotone } from "../static/sharp-duotone/symbols.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Icon100IconLightClassic,
    "regular": Icon100IconRegularClassic,
    "solid": Icon100IconSolidClassic,
    "thin": Icon100IconThinClassic,
  },
  "duotone": {
    "default": Icon100IconDefaultDuotone,
    "light": Icon100IconLightDuotone,
    "regular": Icon100IconRegularDuotone,
    "thin": Icon100IconThinDuotone,
  },
  "sharp": {
    "light": Icon100IconLightSharp,
    "regular": Icon100IconRegularSharp,
    "solid": Icon100IconSolidSharp,
    "thin": Icon100IconThinSharp,
  },
  "sharp-duotone": {
    "light": Icon100IconLightSharpDuotone,
    "regular": Icon100IconRegularSharpDuotone,
    "solid": Icon100IconSolidSharpDuotone,
    "thin": Icon100IconThinSharpDuotone,
  },
};

export const Icon100Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
