import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ProjectorIconLight as ProjectorIconLightClassic, ProjectorIconRegular as ProjectorIconRegularClassic, ProjectorIconSolid as ProjectorIconSolidClassic, ProjectorIconThin as ProjectorIconThinClassic } from "../static/classic/p.js";
import { ProjectorIconDefault as ProjectorIconDefaultDuotone, ProjectorIconLight as ProjectorIconLightDuotone, ProjectorIconRegular as ProjectorIconRegularDuotone, ProjectorIconThin as ProjectorIconThinDuotone } from "../static/duotone/p.js";
import { ProjectorIconLight as ProjectorIconLightSharp, ProjectorIconRegular as ProjectorIconRegularSharp, ProjectorIconSolid as ProjectorIconSolidSharp, ProjectorIconThin as ProjectorIconThinSharp } from "../static/sharp/p.js";
import { ProjectorIconLight as ProjectorIconLightSharpDuotone, ProjectorIconRegular as ProjectorIconRegularSharpDuotone, ProjectorIconSolid as ProjectorIconSolidSharpDuotone, ProjectorIconThin as ProjectorIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ProjectorIconLightClassic,
    "regular": ProjectorIconRegularClassic,
    "solid": ProjectorIconSolidClassic,
    "thin": ProjectorIconThinClassic,
  },
  "duotone": {
    "default": ProjectorIconDefaultDuotone,
    "light": ProjectorIconLightDuotone,
    "regular": ProjectorIconRegularDuotone,
    "thin": ProjectorIconThinDuotone,
  },
  "sharp": {
    "light": ProjectorIconLightSharp,
    "regular": ProjectorIconRegularSharp,
    "solid": ProjectorIconSolidSharp,
    "thin": ProjectorIconThinSharp,
  },
  "sharp-duotone": {
    "light": ProjectorIconLightSharpDuotone,
    "regular": ProjectorIconRegularSharpDuotone,
    "solid": ProjectorIconSolidSharpDuotone,
    "thin": ProjectorIconThinSharpDuotone,
  },
};

export const ProjectorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
