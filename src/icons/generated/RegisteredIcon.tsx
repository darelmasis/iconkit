import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RegisteredIconLight as RegisteredIconLightClassic, RegisteredIconRegular as RegisteredIconRegularClassic, RegisteredIconSolid as RegisteredIconSolidClassic, RegisteredIconThin as RegisteredIconThinClassic } from "../static/classic/r.js";
import { RegisteredIconDefault as RegisteredIconDefaultDuotone, RegisteredIconLight as RegisteredIconLightDuotone, RegisteredIconRegular as RegisteredIconRegularDuotone, RegisteredIconThin as RegisteredIconThinDuotone } from "../static/duotone/r.js";
import { RegisteredIconLight as RegisteredIconLightSharp, RegisteredIconRegular as RegisteredIconRegularSharp, RegisteredIconSolid as RegisteredIconSolidSharp, RegisteredIconThin as RegisteredIconThinSharp } from "../static/sharp/r.js";
import { RegisteredIconLight as RegisteredIconLightSharpDuotone, RegisteredIconRegular as RegisteredIconRegularSharpDuotone, RegisteredIconSolid as RegisteredIconSolidSharpDuotone, RegisteredIconThin as RegisteredIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RegisteredIconLightClassic,
    "regular": RegisteredIconRegularClassic,
    "solid": RegisteredIconSolidClassic,
    "thin": RegisteredIconThinClassic,
  },
  "duotone": {
    "default": RegisteredIconDefaultDuotone,
    "light": RegisteredIconLightDuotone,
    "regular": RegisteredIconRegularDuotone,
    "thin": RegisteredIconThinDuotone,
  },
  "sharp": {
    "light": RegisteredIconLightSharp,
    "regular": RegisteredIconRegularSharp,
    "solid": RegisteredIconSolidSharp,
    "thin": RegisteredIconThinSharp,
  },
  "sharp-duotone": {
    "light": RegisteredIconLightSharpDuotone,
    "regular": RegisteredIconRegularSharpDuotone,
    "solid": RegisteredIconSolidSharpDuotone,
    "thin": RegisteredIconThinSharpDuotone,
  },
};

export const RegisteredIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
