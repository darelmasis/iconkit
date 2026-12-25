import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UniformMartialArtsIconLight as UniformMartialArtsIconLightClassic, UniformMartialArtsIconRegular as UniformMartialArtsIconRegularClassic, UniformMartialArtsIconSolid as UniformMartialArtsIconSolidClassic, UniformMartialArtsIconThin as UniformMartialArtsIconThinClassic } from "../static/classic/u.js";
import { UniformMartialArtsIconDefault as UniformMartialArtsIconDefaultDuotone, UniformMartialArtsIconLight as UniformMartialArtsIconLightDuotone, UniformMartialArtsIconRegular as UniformMartialArtsIconRegularDuotone, UniformMartialArtsIconThin as UniformMartialArtsIconThinDuotone } from "../static/duotone/u.js";
import { UniformMartialArtsIconLight as UniformMartialArtsIconLightSharp, UniformMartialArtsIconRegular as UniformMartialArtsIconRegularSharp, UniformMartialArtsIconSolid as UniformMartialArtsIconSolidSharp, UniformMartialArtsIconThin as UniformMartialArtsIconThinSharp } from "../static/sharp/u.js";
import { UniformMartialArtsIconLight as UniformMartialArtsIconLightSharpDuotone, UniformMartialArtsIconRegular as UniformMartialArtsIconRegularSharpDuotone, UniformMartialArtsIconSolid as UniformMartialArtsIconSolidSharpDuotone, UniformMartialArtsIconThin as UniformMartialArtsIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UniformMartialArtsIconLightClassic,
    "regular": UniformMartialArtsIconRegularClassic,
    "solid": UniformMartialArtsIconSolidClassic,
    "thin": UniformMartialArtsIconThinClassic,
  },
  "duotone": {
    "default": UniformMartialArtsIconDefaultDuotone,
    "light": UniformMartialArtsIconLightDuotone,
    "regular": UniformMartialArtsIconRegularDuotone,
    "thin": UniformMartialArtsIconThinDuotone,
  },
  "sharp": {
    "light": UniformMartialArtsIconLightSharp,
    "regular": UniformMartialArtsIconRegularSharp,
    "solid": UniformMartialArtsIconSolidSharp,
    "thin": UniformMartialArtsIconThinSharp,
  },
  "sharp-duotone": {
    "light": UniformMartialArtsIconLightSharpDuotone,
    "regular": UniformMartialArtsIconRegularSharpDuotone,
    "solid": UniformMartialArtsIconSolidSharpDuotone,
    "thin": UniformMartialArtsIconThinSharpDuotone,
  },
};

export const UniformMartialArtsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
