import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { InputTextIconLight as InputTextIconLightClassic, InputTextIconRegular as InputTextIconRegularClassic, InputTextIconSolid as InputTextIconSolidClassic, InputTextIconThin as InputTextIconThinClassic } from "../static/classic/i.js";
import { InputTextIconDefault as InputTextIconDefaultDuotone, InputTextIconLight as InputTextIconLightDuotone, InputTextIconRegular as InputTextIconRegularDuotone, InputTextIconThin as InputTextIconThinDuotone } from "../static/duotone/i.js";
import { InputTextIconLight as InputTextIconLightSharp, InputTextIconRegular as InputTextIconRegularSharp, InputTextIconSolid as InputTextIconSolidSharp, InputTextIconThin as InputTextIconThinSharp } from "../static/sharp/i.js";
import { InputTextIconLight as InputTextIconLightSharpDuotone, InputTextIconRegular as InputTextIconRegularSharpDuotone, InputTextIconSolid as InputTextIconSolidSharpDuotone, InputTextIconThin as InputTextIconThinSharpDuotone } from "../static/sharp-duotone/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": InputTextIconLightClassic,
    "regular": InputTextIconRegularClassic,
    "solid": InputTextIconSolidClassic,
    "thin": InputTextIconThinClassic,
  },
  "duotone": {
    "default": InputTextIconDefaultDuotone,
    "light": InputTextIconLightDuotone,
    "regular": InputTextIconRegularDuotone,
    "thin": InputTextIconThinDuotone,
  },
  "sharp": {
    "light": InputTextIconLightSharp,
    "regular": InputTextIconRegularSharp,
    "solid": InputTextIconSolidSharp,
    "thin": InputTextIconThinSharp,
  },
  "sharp-duotone": {
    "light": InputTextIconLightSharpDuotone,
    "regular": InputTextIconRegularSharpDuotone,
    "solid": InputTextIconSolidSharpDuotone,
    "thin": InputTextIconThinSharpDuotone,
  },
};

export const InputTextIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
