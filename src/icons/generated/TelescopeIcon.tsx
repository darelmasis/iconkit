import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TelescopeIconLight as TelescopeIconLightClassic, TelescopeIconRegular as TelescopeIconRegularClassic, TelescopeIconSolid as TelescopeIconSolidClassic, TelescopeIconThin as TelescopeIconThinClassic } from "../static/classic/t.js";
import { TelescopeIconDefault as TelescopeIconDefaultDuotone, TelescopeIconLight as TelescopeIconLightDuotone, TelescopeIconRegular as TelescopeIconRegularDuotone, TelescopeIconThin as TelescopeIconThinDuotone } from "../static/duotone/t.js";
import { TelescopeIconLight as TelescopeIconLightSharp, TelescopeIconRegular as TelescopeIconRegularSharp, TelescopeIconSolid as TelescopeIconSolidSharp, TelescopeIconThin as TelescopeIconThinSharp } from "../static/sharp/t.js";
import { TelescopeIconLight as TelescopeIconLightSharpDuotone, TelescopeIconRegular as TelescopeIconRegularSharpDuotone, TelescopeIconSolid as TelescopeIconSolidSharpDuotone, TelescopeIconThin as TelescopeIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TelescopeIconLightClassic,
    "regular": TelescopeIconRegularClassic,
    "solid": TelescopeIconSolidClassic,
    "thin": TelescopeIconThinClassic,
  },
  "duotone": {
    "default": TelescopeIconDefaultDuotone,
    "light": TelescopeIconLightDuotone,
    "regular": TelescopeIconRegularDuotone,
    "thin": TelescopeIconThinDuotone,
  },
  "sharp": {
    "light": TelescopeIconLightSharp,
    "regular": TelescopeIconRegularSharp,
    "solid": TelescopeIconSolidSharp,
    "thin": TelescopeIconThinSharp,
  },
  "sharp-duotone": {
    "light": TelescopeIconLightSharpDuotone,
    "regular": TelescopeIconRegularSharpDuotone,
    "solid": TelescopeIconSolidSharpDuotone,
    "thin": TelescopeIconThinSharpDuotone,
  },
};

export const TelescopeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
