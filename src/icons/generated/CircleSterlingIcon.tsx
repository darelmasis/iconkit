import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleSterlingIconLight as CircleSterlingIconLightClassic, CircleSterlingIconRegular as CircleSterlingIconRegularClassic, CircleSterlingIconSolid as CircleSterlingIconSolidClassic, CircleSterlingIconThin as CircleSterlingIconThinClassic } from "../static/classic/c.js";
import { CircleSterlingIconDefault as CircleSterlingIconDefaultDuotone, CircleSterlingIconLight as CircleSterlingIconLightDuotone, CircleSterlingIconRegular as CircleSterlingIconRegularDuotone, CircleSterlingIconThin as CircleSterlingIconThinDuotone } from "../static/duotone/c.js";
import { CircleSterlingIconLight as CircleSterlingIconLightSharp, CircleSterlingIconRegular as CircleSterlingIconRegularSharp, CircleSterlingIconSolid as CircleSterlingIconSolidSharp, CircleSterlingIconThin as CircleSterlingIconThinSharp } from "../static/sharp/c.js";
import { CircleSterlingIconLight as CircleSterlingIconLightSharpDuotone, CircleSterlingIconRegular as CircleSterlingIconRegularSharpDuotone, CircleSterlingIconSolid as CircleSterlingIconSolidSharpDuotone, CircleSterlingIconThin as CircleSterlingIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleSterlingIconLightClassic,
    "regular": CircleSterlingIconRegularClassic,
    "solid": CircleSterlingIconSolidClassic,
    "thin": CircleSterlingIconThinClassic,
  },
  "duotone": {
    "default": CircleSterlingIconDefaultDuotone,
    "light": CircleSterlingIconLightDuotone,
    "regular": CircleSterlingIconRegularDuotone,
    "thin": CircleSterlingIconThinDuotone,
  },
  "sharp": {
    "light": CircleSterlingIconLightSharp,
    "regular": CircleSterlingIconRegularSharp,
    "solid": CircleSterlingIconSolidSharp,
    "thin": CircleSterlingIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleSterlingIconLightSharpDuotone,
    "regular": CircleSterlingIconRegularSharpDuotone,
    "solid": CircleSterlingIconSolidSharpDuotone,
    "thin": CircleSterlingIconThinSharpDuotone,
  },
};

export const CircleSterlingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
