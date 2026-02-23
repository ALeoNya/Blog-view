import request from "@/util/request";
import type { Resource } from "@/views/resource/resourceList.vue"

export const allResource = function() {
    return request({
        url: '/resource/allResource',
        method: 'post'
    })
}

export const allResourceByTree = function() {
    return request({
        url: '/resource/treeResource',
        method: 'post'
    })
}

export const updResource = function(resource:Resource) {
    console.log(resource.id)
    return request({
        url: '/resource/updResource',
        method: 'post',
        data: {
            id: resource.id,
            resourceName: resource.resourceName,
            url: resource.url,
            requestMethod: resource.requestMethod,
        }
    })
}

export const delResource = function(resource:Resource) {
    return request({
        url: '/resource/delResource',   
        method: 'post',
        data: { 
            id: resource.id
        }
    })
}

export const addResource = function(resource:Resource) {
    return request({
        url: '/resource/addResource',
        method: 'post',
        data: {
            resourceName: resource.resourceName,
            url: resource.url,
            requestMethod: resource.requestMethod,
            isAnonymous: resource.isAnonymous,
            parentId: resource.parentId
        }
    })
}

// Admin 后台添加

export const delResourceById = function(id:any) {
    return request({
        url: `/resource/delResourceById/${id}`,
        method: 'post',
        
    })
}

export const addResourceById = function(resource:any) {
    return request({
        url: '/resource/addResourceById',
        method: 'post',
        data: {
            id: resource.id,
            resourceName: resource.resourceName,
            url: resource.url,
            requestMethod: resource.requestMethod,
        }
    })
}

export const udpResourceById = function(resource:Resource) {
    return request({
        url: '/resource/udpResourceById',
        method: 'post',
        data: {
            id: resource.id,
            resourceName: resource.resourceName,
            url: resource.url,
            requestMethod: resource.requestMethod,
        }
    })
}

export const getResourceByRoleId = function(roleId:number) {
    return request({
        url: `/roleResource/getResourceByRoleId/${roleId}`,
        method: 'post',
    })
}

export const getNoResourceByRoleId = function(roleId:number) {
    return request({
        url: `/roleResource/getNoResourceByRoleId/${roleId}`,
        method: 'post',
    })
}

export const addRoleResource = function(roleId:number,resourceId:number) {
    return request({
        url: "/roleResource/newRoleResource",
        method: 'post',
        data: {
            roleId:roleId,
            resourceId:resourceId
        }
    })
}
export const delRoleResource = function(roleId:number,resourceId:number) {
    return request({
        url: "/roleResource/killRoleResource",
        method: 'post',
        data: {
            roleId:roleId,
            resourceId:resourceId
        }
    })
}