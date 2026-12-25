import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Store24IconLight as Store24IconLightClassic, Store24IconRegular as Store24IconRegularClassic, Store24IconSolid as Store24IconSolidClassic, Store24IconThin as Store24IconThinClassic } from "../static/classic/s.js";
import { Store24IconDefault as Store24IconDefaultDuotone, Store24IconLight as Store24IconLightDuotone, Store24IconRegular as Store24IconRegularDuotone, Store24IconThin as Store24IconThinDuotone } from "../static/duotone/s.js";
import { Store24IconLight as Store24IconLightSharp, Store24IconRegular as Store24IconRegularSharp, Store24IconSolid as Store24IconSolidSharp, Store24IconThin as Store24IconThinSharp } from "../static/sharp/s.js";
import { Store24IconLight as Store24IconLightSharpDuotone, Store24IconRegular as Store24IconRegularSharpDuotone, Store24IconSolid as Store24IconSolidSharpDuotone, Store24IconThin as Store24IconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Store24IconLightClassic,
    "regular": Store24IconRegularClassic,
    "solid": Store24IconSolidClassic,
    "thin": Store24IconThinClassic,
  },
  "duotone": {
    "default": Store24IconDefaultDuotone,
    "light": Store24IconLightDuotone,
    "regular": Store24IconRegularDuotone,
    "thin": Store24IconThinDuotone,
  },
  "sharp": {
    "light": Store24IconLightSharp,
    "regular": Store24IconRegularSharp,
    "solid": Store24IconSolidSharp,
    "thin": Store24IconThinSharp,
  },
  "sharp-duotone": {
    "light": Store24IconLightSharpDuotone,
    "regular": Store24IconRegularSharpDuotone,
    "solid": Store24IconSolidSharpDuotone,
    "thin": Store24IconThinSharpDuotone,
  },
};

export const Store24Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
