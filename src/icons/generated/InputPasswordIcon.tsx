import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { InputPasswordIconLight as InputPasswordIconLightClassic, InputPasswordIconRegular as InputPasswordIconRegularClassic, InputPasswordIconSolid as InputPasswordIconSolidClassic, InputPasswordIconThin as InputPasswordIconThinClassic } from "../static/classic/i.js";
import { InputPasswordIconDefault as InputPasswordIconDefaultDuotone, InputPasswordIconLight as InputPasswordIconLightDuotone, InputPasswordIconRegular as InputPasswordIconRegularDuotone, InputPasswordIconThin as InputPasswordIconThinDuotone } from "../static/duotone/i.js";
import { InputPasswordIconLight as InputPasswordIconLightSharp, InputPasswordIconRegular as InputPasswordIconRegularSharp, InputPasswordIconSolid as InputPasswordIconSolidSharp, InputPasswordIconThin as InputPasswordIconThinSharp } from "../static/sharp/i.js";
import { InputPasswordIconLight as InputPasswordIconLightSharpDuotone, InputPasswordIconRegular as InputPasswordIconRegularSharpDuotone, InputPasswordIconSolid as InputPasswordIconSolidSharpDuotone, InputPasswordIconThin as InputPasswordIconThinSharpDuotone } from "../static/sharp-duotone/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": InputPasswordIconLightClassic,
    "regular": InputPasswordIconRegularClassic,
    "solid": InputPasswordIconSolidClassic,
    "thin": InputPasswordIconThinClassic,
  },
  "duotone": {
    "default": InputPasswordIconDefaultDuotone,
    "light": InputPasswordIconLightDuotone,
    "regular": InputPasswordIconRegularDuotone,
    "thin": InputPasswordIconThinDuotone,
  },
  "sharp": {
    "light": InputPasswordIconLightSharp,
    "regular": InputPasswordIconRegularSharp,
    "solid": InputPasswordIconSolidSharp,
    "thin": InputPasswordIconThinSharp,
  },
  "sharp-duotone": {
    "light": InputPasswordIconLightSharpDuotone,
    "regular": InputPasswordIconRegularSharpDuotone,
    "solid": InputPasswordIconSolidSharpDuotone,
    "thin": InputPasswordIconThinSharpDuotone,
  },
};

export const InputPasswordIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
