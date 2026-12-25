import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LinkSimpleSlashIconLight as LinkSimpleSlashIconLightClassic, LinkSimpleSlashIconRegular as LinkSimpleSlashIconRegularClassic, LinkSimpleSlashIconSolid as LinkSimpleSlashIconSolidClassic, LinkSimpleSlashIconThin as LinkSimpleSlashIconThinClassic } from "../static/classic/l.js";
import { LinkSimpleSlashIconDefault as LinkSimpleSlashIconDefaultDuotone, LinkSimpleSlashIconLight as LinkSimpleSlashIconLightDuotone, LinkSimpleSlashIconRegular as LinkSimpleSlashIconRegularDuotone, LinkSimpleSlashIconThin as LinkSimpleSlashIconThinDuotone } from "../static/duotone/l.js";
import { LinkSimpleSlashIconLight as LinkSimpleSlashIconLightSharp, LinkSimpleSlashIconRegular as LinkSimpleSlashIconRegularSharp, LinkSimpleSlashIconSolid as LinkSimpleSlashIconSolidSharp, LinkSimpleSlashIconThin as LinkSimpleSlashIconThinSharp } from "../static/sharp/l.js";
import { LinkSimpleSlashIconLight as LinkSimpleSlashIconLightSharpDuotone, LinkSimpleSlashIconRegular as LinkSimpleSlashIconRegularSharpDuotone, LinkSimpleSlashIconSolid as LinkSimpleSlashIconSolidSharpDuotone, LinkSimpleSlashIconThin as LinkSimpleSlashIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LinkSimpleSlashIconLightClassic,
    "regular": LinkSimpleSlashIconRegularClassic,
    "solid": LinkSimpleSlashIconSolidClassic,
    "thin": LinkSimpleSlashIconThinClassic,
  },
  "duotone": {
    "default": LinkSimpleSlashIconDefaultDuotone,
    "light": LinkSimpleSlashIconLightDuotone,
    "regular": LinkSimpleSlashIconRegularDuotone,
    "thin": LinkSimpleSlashIconThinDuotone,
  },
  "sharp": {
    "light": LinkSimpleSlashIconLightSharp,
    "regular": LinkSimpleSlashIconRegularSharp,
    "solid": LinkSimpleSlashIconSolidSharp,
    "thin": LinkSimpleSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": LinkSimpleSlashIconLightSharpDuotone,
    "regular": LinkSimpleSlashIconRegularSharpDuotone,
    "solid": LinkSimpleSlashIconSolidSharpDuotone,
    "thin": LinkSimpleSlashIconThinSharpDuotone,
  },
};

export const LinkSimpleSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
